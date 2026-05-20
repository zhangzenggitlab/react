import { useState } from 'react'
import { Form, Input, Popconfirm, Select, Tag, message } from 'antd'

import { Button, FilterForm, Panel, Table } from '@/components'
import type { NoticeItem, NoticeSearchFormValues, NoticeStatusType, NoticeType } from '@/common/api/notice'
import { addNoticeDialog } from './dialog'

const typeOptions: { label: string; value: NoticeType }[] = [
  { label: '通知', value: '1' },
  { label: '公告', value: '2' },
]

const typeTagMap: Record<NoticeType, React.ReactNode> = {
  '1': <Tag color="processing">通知</Tag>,
  '2': <Tag color="success">公告</Tag>,
}

const statusTagMap: Record<NoticeStatusType, React.ReactNode> = {
  '0': <Tag color="success">正常</Tag>,
  '1': <Tag color="default">关闭</Tag>,
}

const Notice = () => {
  const [form] = Form.useForm<NoticeSearchFormValues>()
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const { getData, data, loading } = $.hooks.useRequest($.api.getNoticeList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize, onResetSearch } = $.hooks.usePagination(onSearch)

  async function onSearch() {
    const values = form.getFieldsValue()
    getData({
      title: values.title,
      createBy: values.createBy,
      type: values.type,
      page,
      pageSize,
    }).then((res) => {
      setTotal(res.total)
    })
  }

  function add() {
    addNoticeDialog.open().then(() => {
      message.success('新增成功')
      onSearch()
    })
  }

  function edit(record: NoticeItem) {
    addNoticeDialog
      .open({
        initialValues: {
          id: record.id,
          title: record.title,
          type: record.type,
          content: record.content,
          status: record.status,
        },
      })
      .then(() => {
        message.success('编辑成功')
        onSearch()
      })
  }

  async function deleteOne(record: NoticeItem) {
    await $.api.deleteNotice({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  async function batchDelete() {
    if (!selectedRowKeys.length) {
      message.warning('请先选择要删除的数据')
      return
    }
    await $.api.batchDeleteNotice({ ids: selectedRowKeys.map((item) => Number(item)) })
    setSelectedRowKeys([])
    message.success('批量删除成功')
    await onSearch()
  }

  function exportData() {
    message.success('导出任务已提交（演示）')
  }

  const columns: AntTableColumnsProps<NoticeItem>[] = [
    { dataIndex: 'id', title: '公告序号', width: 100 },
    { dataIndex: 'title', title: '公告标题', width: 340, ellipsis: true },
    {
      dataIndex: 'type',
      title: '公告类型',
      width: 110,
      render: (value: unknown) => typeTagMap[value as NoticeType] ?? '-',
    },
    {
      dataIndex: 'status',
      title: '状态',
      width: 90,
      render: (value: unknown) => statusTagMap[value as NoticeStatusType] ?? '-',
    },
    { dataIndex: 'createBy', title: '创建者', width: 110 },
    { dataIndex: 'createTime', title: '创建时间', width: 180 },
    {
      dataIndex: 'id',
      title: '操作',
      width: 170,
      fixed: 'right',
      render: (_value: unknown, record: NoticeItem) => (
        <div className="flex items-center gap-2">
          <Button type="link" size="small" onClick={() => edit(record)}>
            修改
          </Button>
          <Popconfirm title="确认删除该公告吗？" onConfirm={() => deleteOne(record)}>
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
        <FilterForm form={form} onSearch={onResetSearch} onReset={onReset}>
          <Form.Item label="公告标题" name="title">
            <Input placeholder="请输入公告标题" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="创建人员" name="createBy">
            <Input placeholder="请输入创建人员" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="公告类型" name="type">
            <Select placeholder="请选择类型" allowClear style={{ width: 220 }} options={typeOptions} />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <div className="flex items-center gap-2">
            <Button type="primary" onClick={add}>
              + 新 增
            </Button>
            <Popconfirm title="确认批量删除选中公告吗？" onConfirm={batchDelete}>
              <Button danger>批量删除</Button>
            </Popconfirm>
            <Button onClick={exportData}>导出</Button>
          </div>
        }
      >
        <Table<NoticeItem>
          className="mt-2"
          rowKey="id"
          dataSource={data?.list ?? []}
          loading={loading}
          columns={columns}
          pagination={pagination}
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys),
          }}
        />
      </Panel.Item>
    </Panel>
  )
}

export default Notice
