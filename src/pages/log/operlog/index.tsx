import { useState } from 'react'
import { DatePicker, Form, Input, Popconfirm, Select, Tag, message } from 'antd'

import { Button, FilterForm, Panel, Table } from '@/components'
import { BasePreviewLink } from '@/router/base-preview-link'
import type {
  OperLogBusinessType,
  OperLogItem,
  OperLogSearchFormValues,
  OperLogStatusType,
} from '@/common/api/log'

const statusOptions = [
  { label: '正常', value: '0' },
  { label: '异常', value: '1' },
]

const businessTypeOptions = [
  { label: '查询', value: '0' },
  { label: '新增', value: '1' },
  { label: '修改', value: '2' },
  { label: '删除', value: '3' },
  { label: '导入', value: '4' },
  { label: '导出', value: '5' },
]

const businessTypeTagColorMap: Record<OperLogBusinessType, string> = {
  '0': 'blue',
  '1': 'green',
  '2': 'gold',
  '3': 'volcano',
  '4': 'cyan',
  '5': 'purple',
}

const businessTypeLabelMap = businessTypeOptions.reduce(
  (acc, cur) => ({ ...acc, [cur.value]: cur.label }),
  {} as Record<OperLogBusinessType, string>
)

const Operlog = () => {
  const [form] = Form.useForm<OperLogSearchFormValues>()
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const { getData, data, loading } = $.hooks.useRequest($.api.getOperLogList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize, onResetSearch } = $.hooks.usePagination(onSearch)

  async function onSearch() {
    const values = form.getFieldsValue()
    getData({
      title: values.title,
      businessType: values.businessType,
      operName: values.operName,
      status: values.status,
      beginTime: values.operTimeRange?.[0]?.format('YYYY-MM-DD 00:00:00'),
      endTime: values.operTimeRange?.[1]?.format('YYYY-MM-DD 23:59:59'),
      page,
      pageSize,
    }).then((res) => {
      setTotal(res.total)
    })
  }

  async function deleteOne(record: OperLogItem) {
    await $.api.deleteOperLog({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  async function batchDelete() {
    if (!selectedRowKeys.length) {
      message.warning('请先选择要删除的数据')
      return
    }

    await $.api.batchDeleteOperLog({ ids: selectedRowKeys.map((item) => Number(item)) })
    setSelectedRowKeys([])
    message.success('批量删除成功')
    await onSearch()
  }

  function exportData() {
    message.success('导出任务已提交（演示）')
  }

  const columns: AntTableColumnsProps<OperLogItem>[] = [
    { dataIndex: 'id', title: '日志编号', width: 100 },
    { dataIndex: 'title', title: '系统模块', width: 120 },
    {
      dataIndex: 'businessType',
      title: '操作类型',
      width: 100,
      render: (value: unknown) => {
        const type = value as OperLogBusinessType
        return <Tag color={businessTypeTagColorMap[type]}>{businessTypeLabelMap[type] ?? '-'}</Tag>
      },
    },
    { dataIndex: 'operName', title: '操作人员', width: 110 },
    {
      dataIndex: 'operIp',
      title: '操作地址',
      width: 170,
      render: (value: unknown, record: OperLogItem) => `${value as string} / ${record.operLocation}`,
    },
    { dataIndex: 'operUrl', title: '请求地址', width: 220, ellipsis: true },
    {
      dataIndex: 'status',
      title: '状态',
      width: 90,
      render: (value: unknown) => {
        const status = value as OperLogStatusType
        return status === '0' ? <Tag color="success">正常</Tag> : <Tag color="error">异常</Tag>
      },
    },
    { dataIndex: 'costTime', title: '耗时(ms)', width: 100 },
    { dataIndex: 'operTime', title: '操作时间', width: 170 },
    {
      dataIndex: 'id',
      title: '操作',
      width: 150,
      fixed: 'right',
      render: (_value: unknown, record: OperLogItem) => (
        <div className="flex items-center gap-2">
          <BasePreviewLink to={`/log/operlog/details/${record.id}`}>
            <Button type="link" size="small">
              查看
            </Button>
          </BasePreviewLink>
          <Popconfirm title="确认删除该日志吗？" onConfirm={() => deleteOne(record)}>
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
          <Form.Item label="系统模块" name="title">
            <Input placeholder="请输入系统模块" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="操作类型" name="businessType">
            <Select placeholder="请选择操作类型" allowClear style={{ width: 220 }} options={businessTypeOptions} />
          </Form.Item>
          <Form.Item label="操作人员" name="operName">
            <Input placeholder="请输入操作人员" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select placeholder="请选择状态" allowClear style={{ width: 220 }} options={statusOptions} />
          </Form.Item>
          <Form.Item label="操作时间" name="operTimeRange">
            <DatePicker.RangePicker style={{ width: 320 }} />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <div className="flex items-center gap-2">
            <Popconfirm title="确认批量删除选中日志吗？" onConfirm={batchDelete}>
              <Button danger>批量删除</Button>
            </Popconfirm>
            <Button onClick={exportData}>导出</Button>
          </div>
        }
      >
        <Table<OperLogItem>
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

export default Operlog
