import React from 'react'
import { Form, Input, Popconfirm, Select, Tag, TreeSelect, Typography, message } from 'antd'

import { Button, Panel, Table } from '@/components'
import { FilterForm } from '@/components/filter-form'

type UserStatus = '1' | '2'

interface UserRow {
  id: number
  name: string
  username: string
  phone: string
  mail: string
  status: UserStatus
  departmentId: number
  createTime: string
  roles?: number[]
}

interface FilterValues {
  name?: string
  username?: string
  phone?: string
  mail?: string
  status?: UserStatus
  departmentId?: number
}

const statusOptions = [
  { label: '启用', value: '1' },
  { label: '禁用', value: '2' },
]

const departmentList = [
  { id: 1, name: '总公司', parentId: null },
  { id: 11, name: '研发部', parentId: 1 },
  { id: 12, name: '销售部', parentId: 1 },
  { id: 2, name: '华东分公司', parentId: null },
  { id: 21, name: '运营组', parentId: 2 },
]

const mockUsers: UserRow[] = [
  {
    id: 1,
    name: '张三',
    username: 'zhangsan',
    phone: '13800001111',
    mail: 'zhangsan@example.com',
    status: '1',
    departmentId: 11,
    createTime: '2026-05-01 09:30:20',
    roles: [1, 2],
  },
  {
    id: 2,
    name: '李四',
    username: 'lisi',
    phone: '13900002222',
    mail: 'lisi@example.com',
    status: '2',
    departmentId: 12,
    createTime: '2026-05-03 11:20:10',
    roles: [2],
  },
  {
    id: 3,
    name: '王五',
    username: 'wangwu',
    phone: '13700003333',
    mail: 'wangwu@example.com',
    status: '1',
    departmentId: 21,
    createTime: '2026-05-08 15:06:55',
    roles: [3],
  },
]

export default function User() {
  const [form] = Form.useForm<FilterValues>()
  const [list, setList] = React.useState<UserRow[]>(mockUsers)

  function onSearch() {
    const values = form.getFieldsValue()

    const next = mockUsers.filter((item) => {
      if (values.name && !item.name.includes(values.name)) return false
      if (values.username && !item.username.includes(values.username)) return false
      if (values.phone && !item.phone.includes(values.phone)) return false
      if (values.mail && !item.mail.includes(values.mail)) return false
      if (values.status && item.status !== values.status) return false
      if (values.departmentId && item.departmentId !== values.departmentId) return false

      return true
    })

    setList(next)
  }

  function onReset() {
    setList(mockUsers)
  }

  function add() {
    message.info('仅演示 UI，未接入新增接口')
  }

  function edit(record: UserRow) {
    message.info(`仅演示 UI，未接入编辑接口：${record.name}`)
  }

  function setRole(record: UserRow) {
    message.info(`仅演示 UI，未接入角色分配接口：${record.name}`)
  }

  function deleteUser(record: UserRow) {
    message.info(`仅演示 UI，未接入删除接口：${record.name}`)
  }

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item>
        <FilterForm form={form} onSearch={onSearch} onReset={onReset}>
          <Form.Item label="姓名" name="name">
            <Input placeholder="请输入" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="账号" name="username">
            <Input placeholder="请输入" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="手机号码" name="phone">
            <Input placeholder="请输入" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="邮箱" name="mail">
            <Input placeholder="请输入" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select placeholder="请输入" allowClear style={{ width: 220 }} options={statusOptions} />
          </Form.Item>
          <Form.Item label="公司/部门" name="departmentId">
            <TreeSelect
              placeholder="请输入"
              allowClear
              style={{ width: 220 }}
              treeData={departmentList}
              fieldNames={{ label: 'name', value: 'id' }}
              treeDefaultExpandAll
            />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        rightNodes={
          <Button type="primary" onClick={add}>
            + 新 增
          </Button>
        }
      >
        <Table
          className="mt-2"
          dataSource={list}
          columns={[
            { dataIndex: 'name', title: '姓名' },
            { dataIndex: 'username', title: '账号' },
            { dataIndex: 'phone', title: '手机号' },
            { dataIndex: 'mail', title: '邮箱' },
            {
              dataIndex: 'status',
              title: '状态',
              render: (value: UserStatus) => {
                return value === '1' ? <Tag color="success">启用</Tag> : <Tag color="error">禁用</Tag>
              },
            },
            {
              dataIndex: 'departmentId',
              title: '公司/部门',
              render: (value: number) => {
                return departmentList.find((item) => item.id === value)?.name || '-'
              },
            },
            { dataIndex: 'createTime', title: '创建时间' },
            {
              width: 220,
              dataIndex: 'id',
              title: '操作',
              fixed: 'right',
              render: (_, record: UserRow) => {
                return (
                  <div className="flex items-center gap-2">
                    <Typography.Link onClick={() => setRole(record)}>分配角色</Typography.Link>
                    <Typography.Link onClick={() => edit(record)}>编辑</Typography.Link>
                    <Popconfirm title="确认删除吗？" onConfirm={() => deleteUser(record)}>
                      <Typography.Link>删除</Typography.Link>
                    </Popconfirm>
                  </div>
                )
              },
            },
          ]}
          pagination={{
            current: 1,
            pageSize: 10,
            total: list.length,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
          scroll={{ x: 1200 }}
        />
      </Panel.Item>
    </Panel>
  )
}
