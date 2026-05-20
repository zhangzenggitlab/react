import { useState } from 'react'
import { DatePicker, Form, Input, Popconfirm, Select, Tag, message } from 'antd'
import { useNavigate } from 'react-router-dom'

import { Button, FilterForm, Panel, Table } from '@/components'
import type { DictItem, DictSearchFormValues, DictStatusType } from '@/common/api/dict'
import { addDictDialog } from './dialog'

const statusOptions = [
  { label: '正常', value: '0' },
  { label: '停用', value: '1' },
]

const Dict = () => {
  const [form] = Form.useForm<DictSearchFormValues>()
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const navigate = useNavigate()

  const { getData, data, loading } = $.hooks.useRequest($.api.getDictList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize, onResetSearch } = $.hooks.usePagination(onSearch)

  async function onSearch() {
    const values = form.getFieldsValue()

    getData({
      name: values.name,
      type: values.type,
      status: values.status,
      beginTime: values.createTimeRange?.[0]?.format('YYYY-MM-DD 00:00:00'),
      endTime: values.createTimeRange?.[1]?.format('YYYY-MM-DD 23:59:59'),
      page,
      pageSize,
    }).then((res) => {
      setTotal(res.total)
    })
  }

  function add() {
    addDictDialog.open().then(() => {
      message.success('新增成功')
      onSearch()
    })
  }

  function edit(record: DictItem) {
    addDictDialog
      .open({
        initialValues: record,
      })
      .then(() => {
        message.success('编辑成功')
        onSearch()
      })
  }

  async function deleteOne(record: DictItem) {
    await $.api.deleteDict({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  async function batchDelete() {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的数据')
      return
    }

    await $.api.batchDeleteDict({ ids: selectedRowKeys.map((item) => Number(item)) })
    setSelectedRowKeys([])
    message.success('批量删除成功')
    await onSearch()
  }

  function exportData() {
    message.success('导出任务已提交（演示）')
  }

  function openItems(record: DictItem) {
    navigate(`/setting/dict/data/${encodeURIComponent(record.type)}`, {
      state: {
        dictName: record.name,
        dictType: record.type,
      },
    })
  }

  const columns: AntTableColumnsProps<DictItem>[] = [
    { dataIndex: 'id', title: '字典序号', width: 100 },
    { dataIndex: 'name', title: '字典名称', width: 180 },
    { dataIndex: 'type', title: '字典类型', width: 220 },
    {
      dataIndex: 'status',
      title: '状态',
      width: 100,
      render: (value: unknown) => {
        const status = value as DictStatusType
        return status === '0' ? <Tag color="success">正常</Tag> : <Tag color="error">停用</Tag>
      },
    },
    { dataIndex: 'remark', title: '备注', ellipsis: true },
    { dataIndex: 'createTime', title: '创建时间', width: 180 },
    {
      dataIndex: 'id',
      title: '操作',
      width: 220,
      fixed: 'right',
      render: (_value: unknown, record: DictItem) => {
        return (
          <div className="flex items-center gap-2">
            <Button type="link" size="small" onClick={() => openItems(record)}>
              字典数据
            </Button>
            <Button type="link" size="small" onClick={() => edit(record)}>
              修改
            </Button>
            <Popconfirm title="确认删除该字典吗？" onConfirm={() => deleteOne(record)}>
              <Button type="text" size="small" danger>
                删除
              </Button>
            </Popconfirm>
          </div>
        )
      },
    },
  ]

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item>
        <FilterForm form={form} onSearch={onResetSearch} onReset={onReset}>
          <Form.Item label="字典名称" name="name">
            <Input placeholder="请输入字典名称" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="字典类型" name="type">
            <Input placeholder="请输入字典类型" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select placeholder="请选择状态" allowClear style={{ width: 220 }} options={statusOptions} />
          </Form.Item>
          <Form.Item label="创建时间" name="createTimeRange">
            <DatePicker.RangePicker style={{ width: 320 }} />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <div className="flex items-center gap-2">
            <Button type="primary" onClick={add}>
              + 新 增
            </Button>
            <Popconfirm title="确认批量删除选中数据吗？" onConfirm={batchDelete}>
              <Button danger>批量删除</Button>
            </Popconfirm>
            <Button onClick={exportData}>导出</Button>
          </div>
        }
      >
        <Table<DictItem>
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

export default Dict
