import { Form, Input, Popconfirm, Select, Tag, message } from 'antd'
import { useEffect } from 'react'

import { Button, FilterForm, Panel, Table } from '@/components'
import type { TagItem, TagStatusType } from '@/common/api/tag'
import { addTagDialog } from './dialog'
import { tagStatusOptions, type TagFilterValuesType } from './define'

export default function CmsTagPage() {
  const [form] = Form.useForm<TagFilterValuesType>()
  const { getData, data, loading } = $.hooks.useRequest($.api.getTagList, {}, true)

  // `getData` is recreated by the custom hook, we only need one initial fetch on mount.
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

  function add() {
    addTagDialog.open().then(() => {
      message.success('新增成功')
      onSearch()
    })
  }

  function edit(record: TagItem) {
    addTagDialog
      .open({
        initialValues: {
          id: record.id,
          tag: record.tag,
          color: record.color,
          enable: record.enable,
          isHot: record.isHot,
          autoRecommend: record.autoRecommend,
          aggregatePage: record.aggregatePage,
        },
      })
      .then(() => {
        message.success('编辑成功')
        onSearch()
      })
  }

  async function deleteOne(record: TagItem) {
    await $.api.deleteTag({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  async function toggleEnable(record: TagItem) {
    const nextStatus: TagStatusType = record.enable === '0' ? '1' : '0'
    await $.api.saveTag({
      id: record.id,
      tag: record.tag,
      color: record.color,
      enable: nextStatus,
      isHot: record.isHot,
      autoRecommend: record.autoRecommend,
      aggregatePage: record.aggregatePage,
    })
    message.success(`标签「${record.tag}」已${nextStatus === '0' ? '启用' : '禁用'}`)
    await onSearch()
  }

  const columns: AntTableColumnsProps<TagItem>[] = [
    { dataIndex: 'tag', title: '标签名称', width: 180 },
    {
      dataIndex: 'color',
      title: '标签颜色',
      width: 140,
      render: (value: unknown) => {
        const color = String(value)
        return <Tag color={color}>{color}</Tag>
      },
    },
    { dataIndex: 'count', title: '使用次数', width: 120 },
    {
      dataIndex: 'enable',
      title: '状态',
      width: 100,
      render: (value: unknown) => (String(value) === '0' ? <Tag color="success">启用</Tag> : <Tag color="default">禁用</Tag>),
    },
    {
      dataIndex: 'features',
      title: '功能',
      render: (_value: unknown, record: TagItem) => (
        <div className="flex items-center gap-2">
          {record.isHot && <Tag color="gold">热门标签</Tag>}
          {record.autoRecommend && <Tag color="processing">自动推荐</Tag>}
          {record.aggregatePage && <Tag color="cyan">标签聚合页</Tag>}
          {!record.isHot && !record.autoRecommend && !record.aggregatePage && <span>-</span>}
        </div>
      ),
    },
    {
      dataIndex: 'id',
      title: '操作',
      width: 220,
      fixed: 'right',
      render: (_value: unknown, record: TagItem) => (
        <div className="flex items-center gap-2">
          <Button type="link" size="small" onClick={() => edit(record)}>
            编辑
          </Button>
          <Button type="link" size="small" onClick={() => toggleEnable(record)}>
            {record.enable === '0' ? '禁用' : '启用'}
          </Button>
          <Popconfirm title="确认删除该标签吗？" onConfirm={() => deleteOne(record)}>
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
          <Form.Item label="标签名称" name="tag">
            <Input allowClear placeholder="请输入标签名称" style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="enable">
            <Select allowClear placeholder="请选择状态" options={tagStatusOptions} style={{ width: 220 }} />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <Button type="primary" onClick={add}>
            + 新 增
          </Button>
        }
      >
        <Table<TagItem>
          rowKey="id"
          className="mt-2"
          dataSource={data?.list ?? []}
          loading={loading}
          columns={columns}
          pagination={false}
        />
      </Panel.Item>
    </Panel>
  )
}
