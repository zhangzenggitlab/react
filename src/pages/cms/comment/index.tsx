import { Form, Input, Popconfirm, Select, Tag, Tooltip, message } from 'antd'
import { useEffect } from 'react'

import { Button, FilterForm, Panel, Table } from '@/components'
import type { CommentItem, CommentStatus } from '@/common/api/comment'
import { maskSensitiveWords } from '@/common/api/comment'
import { replyCommentDialog, sensitiveWordDialog } from './dialog'
import { commentStatusOptions, commentStatusTagMap, type CommentFilterValuesType } from './define'

export default function CmsCommentPage() {
  const [form] = Form.useForm<CommentFilterValuesType>()
  const { getData, data, loading } = $.hooks.useRequest($.api.getCommentList, {}, true)

  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    void getData({})
  }, [])
  /* eslint-enable react-hooks/exhaustive-deps */

  async function onSearch() {
    const values = form.getFieldsValue()
    await getData(values)
  }

  async function onReset() {
    form.resetFields()
    await getData({})
  }

  async function review(record: CommentItem, status: Extract<CommentStatus, 'approved' | 'rejected'>) {
    await $.api.reviewComment({ id: record.id, status })
    message.success(status === 'approved' ? '评论已通过审核' : '评论已拒绝')
    await onSearch()
  }

  function reply(record: CommentItem) {
    replyCommentDialog.open({ record }).then(() => {
      message.success('回复成功')
      void onSearch()
    })
  }

  async function like(record: CommentItem) {
    await $.api.likeComment({ id: record.id })
    message.success('点赞成功')
    await onSearch()
  }

  async function handleReport(record: CommentItem, action: 'dismiss' | 'confirm') {
    await $.api.handleReport({ id: record.id, action })
    message.success(action === 'confirm' ? '已确认举报并拒绝评论' : '已忽略举报')
    await onSearch()
  }

  async function deleteOne(record: CommentItem) {
    await $.api.deleteComment({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  function openSensitiveWordDialog() {
    sensitiveWordDialog.open().then(() => {
      message.success('敏感词配置已保存')
      void onSearch()
    })
  }

  const columns: AntTableColumnsProps<CommentItem>[] = [
    { dataIndex: 'user', title: '用户名', width: 120 },
    {
      dataIndex: 'content',
      title: '评论内容',
      width: 280,
      ellipsis: true,
      render: (value: unknown, record: CommentItem) => {
        const content = String(value)
        const displayContent = record.hasSensitiveWord ? maskSensitiveWords(content) : content
        return (
          <div className="flex flex-col gap-1">
            <Tooltip title={content}>
              <span>{displayContent}</span>
            </Tooltip>
            {record.hasSensitiveWord && <Tag color="volcano">命中敏感词</Tag>}
          </div>
        )
      },
    },
    { dataIndex: 'time', title: '评论时间', width: 170 },
    {
      dataIndex: 'status',
      title: '状态',
      width: 100,
      render: (value: unknown) => {
        const status = value as CommentStatus
        const config = commentStatusTagMap[status]
        return <Tag color={config.color}>{config.label}</Tag>
      },
    },
    { dataIndex: 'ip', title: 'IP地址', width: 140 },
    {
      dataIndex: 'likes',
      title: '点赞',
      width: 90,
      render: (value: unknown) => <Tag color="blue">{value as number}</Tag>,
    },
    {
      dataIndex: 'reports',
      title: '举报',
      width: 90,
      render: (value: unknown) => {
        const count = Number(value)
        return count > 0 ? <Tag color="red">{count}</Tag> : <span>0</span>
      },
    },
    {
      dataIndex: 'reply',
      title: '管理员回复',
      width: 220,
      ellipsis: true,
      render: (value: unknown, record: CommentItem) => {
        if (!value) {
          return '-'
        }
        return (
          <Tooltip title={`${String(value)}${record.replyTime ? ` (${record.replyTime})` : ''}`}>
            <span>{String(value)}</span>
          </Tooltip>
        )
      },
    },
    {
      dataIndex: 'id',
      title: '操作',
      fixed: 'right',
      width: 360,
      render: (_value: unknown, record: CommentItem) => (
        <div className="flex flex-wrap items-center gap-1">
          {record.status === 'pending' && (
            <>
              <Button type="link" size="small" onClick={() => review(record, 'approved')}>
                通过
              </Button>
              <Button type="link" size="small" danger onClick={() => review(record, 'rejected')}>
                拒绝
              </Button>
            </>
          )}
          <Button type="link" size="small" onClick={() => reply(record)}>
            回复
          </Button>
          <Button type="link" size="small" onClick={() => like(record)}>
            点赞
          </Button>
          {record.reports > 0 && (
            <>
              <Button type="link" size="small" onClick={() => handleReport(record, 'dismiss')}>
                忽略举报
              </Button>
              <Button type="link" size="small" danger onClick={() => handleReport(record, 'confirm')}>
                确认举报
              </Button>
            </>
          )}
          <Popconfirm title="确认删除该评论吗？" onConfirm={() => deleteOne(record)}>
            <Button type="text" size="small" danger>
              删除
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ]

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item>
        <FilterForm form={form} onSearch={onSearch} onReset={onReset}>
          <Form.Item label="用户名" name="user">
            <Input allowClear placeholder="请输入用户名" style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="评论内容" name="content">
            <Input allowClear placeholder="请输入评论内容" style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select allowClear placeholder="请选择状态" options={commentStatusOptions} style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="IP地址" name="ip">
            <Input allowClear placeholder="请输入IP地址" style={{ width: 220 }} />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <Button onClick={openSensitiveWordDialog}>敏感词配置</Button>
        }
      >
        <Table<CommentItem>
          rowKey="id"
          className="mt-2"
          dataSource={data?.list ?? []}
          loading={loading}
          columns={columns}
          pagination={false}
          scroll={{ x: 1400 }}
        />
      </Panel.Item>
    </Panel>
  )
}
