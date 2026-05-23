import { Form, Input, Popconfirm, Select, Tag, message } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button, FilterForm, Panel, Table } from '@/components'
import { BasePreviewLink } from '@/router/base-preview-link'
import {
  cmsChannelOptions,
  cmsMockList,
  cmsStatusOptions,
  cmsStatusTagMap,
  getChannelLabel,
  type CmsArticle,
  type CmsStatus,
} from './define'

type CmsSearchValues = {
  title?: string
  channel?: string
  status?: CmsStatus
}

export default function CmsPage() {
  const navigate = useNavigate()
  const [form] = Form.useForm<CmsSearchValues>()
  const [dataSource, setDataSource] = useState<CmsArticle[]>(cmsMockList)

  function onSearch() {
    const values = form.getFieldsValue()
    const filtered = cmsMockList.filter((item) => {
      const titleHit = values.title ? item.title.includes(values.title) : true
      const channelHit = values.channel ? item.channel === values.channel : true
      const statusHit = values.status ? item.status === values.status : true
      return titleHit && channelHit && statusHit
    })
    setDataSource(filtered)
  }

  function onReset() {
    form.resetFields()
    setDataSource(cmsMockList)
  }

  function onDelete(record: CmsArticle) {
    setDataSource((prev) => prev.filter((item) => item.id !== record.id))
    message.success(`已删除内容《${record.title}》（演示）`)
  }

  const columns: AntTableColumnsProps<CmsArticle>[] = [
    { dataIndex: 'id', title: '编号', width: 90 },
    { dataIndex: 'title', title: '标题', width: 280, ellipsis: true },
    {
      dataIndex: 'channel',
      title: '栏目',
      width: 140,
      render: (value: unknown) => getChannelLabel(String(value)),
    },
    { dataIndex: 'author', title: '作者', width: 120 },
    { dataIndex: 'publishAt', title: '发布时间', width: 180 },
    {
      dataIndex: 'top',
      title: '置顶',
      width: 90,
      render: (value: unknown) => ((value as boolean) ? <Tag color="gold">置顶</Tag> : <Tag>普通</Tag>),
    },
    {
      dataIndex: 'status',
      title: '状态',
      width: 100,
      render: (value: unknown) => {
        const status = value as CmsStatus
        return <Tag color={status === 'published' ? 'success' : 'default'}>{cmsStatusTagMap[status]}</Tag>
      },
    },
    {
      dataIndex: 'id',
      title: '操作',
      fixed: 'right',
      width: 200,
      render: (_value: unknown, record: CmsArticle) => (
        <div className="flex items-center gap-2">
          <BasePreviewLink to={`/cms/content/details/${record.id}`}>
            <Button type="link" size="small">
              查看
            </Button>
          </BasePreviewLink>
          <Button type="link" size="small" onClick={() => navigate(`/cms/content/edit/${record.id}`)}>
            编辑
          </Button>
          <Popconfirm title="确认删除该内容吗？" onConfirm={() => onDelete(record)}>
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
          <Form.Item label="标题" name="title">
            <Input allowClear placeholder="请输入标题" style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="栏目" name="channel">
            <Select allowClear placeholder="请选择栏目" options={cmsChannelOptions} style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select allowClear placeholder="请选择状态" options={cmsStatusOptions} style={{ width: 220 }} />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <Button type="primary" onClick={() => navigate('/cms/content/add')}>
            + 新 增
          </Button>
        }
      >
        <Table<CmsArticle> rowKey="id" className="mt-2" dataSource={dataSource} columns={columns} pagination={false} />
      </Panel.Item>
    </Panel>
  )
}
