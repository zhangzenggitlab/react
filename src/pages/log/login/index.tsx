import { useState } from 'react'
import { DatePicker, Form, Input, Popconfirm, Select, Tag, message } from 'antd'

import { Button, FilterForm, Panel, Table } from '@/components'
import { BasePreviewLink } from '@/router/base-preview-link'
import type { LoginLogItem, LoginLogSearchFormValues, LoginLogStatusType } from '@/common/api/log'

const statusOptions = [
  { label: '成功', value: '0' },
  { label: '失败', value: '1' },
  { label: '退出', value: '2' },
]

const statusTagMap: Record<LoginLogStatusType, React.ReactNode> = {
  '0': <Tag color="success">成功</Tag>,
  '1': <Tag color="error">失败</Tag>,
  '2': <Tag color="default">退出</Tag>,
}

const Login = () => {
  const [form] = Form.useForm<LoginLogSearchFormValues>()
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const { getData, data, loading } = $.hooks.useRequest($.api.getLoginLogList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize, onResetSearch } = $.hooks.usePagination(onSearch)

  async function onSearch() {
    const values = form.getFieldsValue()
    getData({
      ipaddr: values.ipaddr,
      userName: values.userName,
      status: values.status,
      beginTime: values.loginTimeRange?.[0]?.format('YYYY-MM-DD 00:00:00'),
      endTime: values.loginTimeRange?.[1]?.format('YYYY-MM-DD 23:59:59'),
      page,
      pageSize,
    }).then((res) => {
      setTotal(res.total)
    })
  }

  async function deleteOne(record: LoginLogItem) {
    await $.api.deleteLoginLog({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  async function batchDelete() {
    if (!selectedRowKeys.length) {
      message.warning('请先选择要删除的数据')
      return
    }

    await $.api.batchDeleteLoginLog({ ids: selectedRowKeys.map((item) => Number(item)) })
    setSelectedRowKeys([])
    message.success('批量删除成功')
    await onSearch()
  }

  function exportData() {
    message.success('导出任务已提交（演示）')
  }

  const columns: AntTableColumnsProps<LoginLogItem>[] = [
    { dataIndex: 'id', title: '访问编号', width: 100 },
    { dataIndex: 'userName', title: '用户名称', width: 120 },
    { dataIndex: 'ipaddr', title: '登录地址', width: 150 },
    { dataIndex: 'loginLocation', title: '登录地点', width: 170 },
    { dataIndex: 'browser', title: '浏览器', width: 120 },
    { dataIndex: 'os', title: '操作系统', width: 120 },
    {
      dataIndex: 'status',
      title: '登录状态',
      width: 100,
      render: (value: unknown) => statusTagMap[value as LoginLogStatusType] ?? '-',
    },
    { dataIndex: 'msg', title: '操作信息', width: 220, ellipsis: true },
    { dataIndex: 'loginTime', title: '登录时间', width: 170 },
    {
      dataIndex: 'id',
      title: '操作',
      width: 150,
      fixed: 'right',
      render: (_value: unknown, record: LoginLogItem) => (
        <div className="flex items-center gap-2">
          <BasePreviewLink to={`/log/login/details/${record.id}`}>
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
          <Form.Item label="登录地址" name="ipaddr">
            <Input placeholder="请输入登录地址" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="用户名称" name="userName">
            <Input placeholder="请输入用户名称" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select placeholder="登录状态" allowClear style={{ width: 220 }} options={statusOptions} />
          </Form.Item>
          <Form.Item label="登录时间" name="loginTimeRange">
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
        <Table<LoginLogItem>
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

export default Login
