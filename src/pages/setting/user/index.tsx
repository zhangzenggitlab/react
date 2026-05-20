import { Form, Input, Popconfirm, Select, Tag, TreeSelect, message } from 'antd'

import { Button, Panel, Table, FilterForm } from '@/components'
import { addDialog, setRoleDialog } from './dialog'
import {
  departmentList,
  filterColumns,
  statusOptions,
  type FilterValuesType,
  type UserStatusType,
  type UserRowType,
} from './define'
import { BasePreviewLink } from '@/router/base-preview-link'

export default function User() {
  const [form] = Form.useForm<FilterValuesType>()

  const { getData, data, loading } = $.hooks.useRequest($.api.getUserList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize, onResetSearch } = $.hooks.usePagination(onSearch)

  async function onSearch() {
    const values = form.getFieldsValue()

    getData({ ...values, page, pageSize }).then((res) => {
      setTotal(res.total)
    })
  }

  function add() {
    addDialog.open().then((res) => {
      message.success('仅演示 UI，未接入新增接口')
      console.log('新增用户：', res)
      onSearch()
    })
  }

  function edit(initialValues: UserRowType) {
    addDialog.open({ initialValues }).then((res) => {
      message.success('仅演示 UI，未接入新增接口')
      console.log('编辑用户：', res)
      onSearch()
    })
  }

  function setRole(record: UserRowType) {
    setRoleDialog
      .open({
        roles: record.roles,
      })
      .then((res) => {
        console.log('分配角色成功：', res)
      })
  }

  function deleteUser(record: UserRowType) {
    message.info(`仅演示 UI，未接入删除接口：${record.name}`)
  }

  function getUserTableColumns(): AntTableColumnsProps<UserRowType>[] {
    return [
      { dataIndex: 'name', title: '姓名' },
      { dataIndex: 'username', title: '账号' },
      { dataIndex: 'phone', title: '手机号' },
      { dataIndex: 'mail', title: '邮箱' },
      {
        dataIndex: 'status',
        title: '状态',
        render: (value: unknown) => {
          const status = value as UserStatusType
          return status === '1' ? <Tag color="success">启用</Tag> : <Tag color="error">禁用</Tag>
        },
      },
      {
        dataIndex: 'departmentId',
        title: '公司/部门',
        render: (value: unknown) => {
          return departmentList.find((item) => item.id === value)?.name || '-'
        },
      },
      { dataIndex: 'createTime', title: '创建时间' },
      {
        width: 220,
        dataIndex: 'id',
        title: '操作',
        fixed: 'right',
        render: (_value, record) => {
          const row = record as UserRowType
          return (
            <div className="flex items-center gap-2">
              <BasePreviewLink to={`/setting/user/details/${row.id}`} query={{ id: row.id }}>
                <Button type="link" size="small">
                  查看
                </Button>
              </BasePreviewLink>

              <Button type="link" size="small" onClick={() => setRole(row)}>
                分配角色
              </Button>
              <Button type="link" size="small" onClick={() => edit(row)}>
                修改
              </Button>
              <Popconfirm title="确认删除吗？" onConfirm={() => deleteUser(row)}>
                <Button type="text" size="small" danger>
                  删除
                </Button>
              </Popconfirm>
            </div>
          )
        },
      },
    ]
  }

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item>
        <FilterForm form={form} onSearch={onResetSearch} onReset={onReset}>
          {filterColumns.map((column) => {
            return (
              <Form.Item key={column.name} label={column.label} name={column.name}>
                {column.component === 'input' ? (
                  <Input placeholder="请输入" allowClear style={{ width: 220 }} />
                ) : column.component === 'select' ? (
                  <Select placeholder="请输入" allowClear style={{ width: 220 }} options={statusOptions} />
                ) : (
                  <TreeSelect
                    placeholder="请输入"
                    allowClear
                    style={{ width: 220 }}
                    treeData={departmentList}
                    fieldNames={{ label: 'name', value: 'id' }}
                    treeDefaultExpandAll
                  />
                )}
              </Form.Item>
            )
          })}
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <Button type="primary" onClick={add}>
            + 新 增
          </Button>
        }
      >
        <Table
          className="mt-2"
          dataSource={data?.list}
          loading={loading}
          columns={getUserTableColumns()}
          pagination={pagination}
        />
      </Panel.Item>
    </Panel>
  )
}
