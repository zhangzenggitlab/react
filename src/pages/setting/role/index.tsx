import { Dropdown, Form, Input, Popconfirm, message } from 'antd'
import { EllipsisOutlined } from '@ant-design/icons'

import { Button, FilterForm, Panel, Table } from '@/components'
import { addRoleDialog, setRoleMenuDialog } from './dialog'
import { type FilterValuesType, type RoleRowType } from './define'

const Role: BaseFc<unknown, { title: string }> = () => {
  const [form] = Form.useForm<FilterValuesType>()

  const { getData, data, loading } = $.hooks.useRequest($.api.getRoleList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize, onResetSearch } = $.hooks.usePagination(onSearch)

  async function onSearch() {
    const values = form.getFieldsValue()

    getData({
      ...values,
      page,
      pageSize,
    }).then((res) => {
      setTotal(res.total)
    })
  }

  function add() {
    addRoleDialog.open().then(() => {
      message.success('新增成功')
      onSearch()
    })
  }

  function edit(record: RoleRowType) {
    addRoleDialog
      .open({
        initialValues: record,
      })
      .then(() => {
        message.success('编辑成功')
        onSearch()
      })
  }

  function addChild(record: RoleRowType) {
    addRoleDialog
      .open({
        initialValues: { parentId: record.id },
      })
      .then(() => {
        message.success('新增成功')
        onSearch()
      })
  }

  function openSetRoleMenu(record: RoleRowType) {
    setRoleMenuDialog
      .open({
        id: record.id,
      })
      .then(() => {
        message.success('菜单权限已保存')
      })
  }

  async function deleteRole(record: RoleRowType) {
    await $.api.deleteRole({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  const getRoleTableColumns: AntTableColumnsProps<RoleRowType>[] = [
    { dataIndex: 'name', title: '名称' },
    { dataIndex: 'permission', title: '权限码' },
    { dataIndex: 'sort', title: '排序' },
    { dataIndex: 'remark', title: '备注' },
    {
      width: 200,
      dataIndex: 'id',
      title: '操作',
      fixed: 'right',
      render: (_value: unknown, record: RoleRowType) => {
        return (
          <div className="flex items-center gap-2">
            <Button type="link" size="small" onClick={() => edit(record)}>
              编辑
            </Button>

            <Popconfirm title="提示" description="确定删除?" onConfirm={() => deleteRole(record)}>
              <Button type="text" size="small" danger>
                删除
              </Button>
            </Popconfirm>

            <Dropdown
              menu={{
                items: [
                  {
                    label: '新增子项',
                    key: 'add-child',
                    onClick: () => addChild(record),
                  },
                  {
                    label: '菜单权限',
                    key: 'set-menu',
                    onClick: () => openSetRoleMenu(record),
                  },
                ],
              }}
            >
              <Button type="link" size="small" icon={<EllipsisOutlined />} onClick={(e) => e.preventDefault()} />
            </Dropdown>
          </div>
        )
      },
    },
  ]

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item>
        <FilterForm form={form} onSearch={onResetSearch} onReset={onReset}>
          <Form.Item label="名称" name="name">
            <Input placeholder="请输入" allowClear style={{ width: 220 }} />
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
        <Table<RoleRowType>
          className="mt-2"
          dataSource={data?.list ?? []}
          loading={loading}
          columns={getRoleTableColumns}
          pagination={pagination}
        />
      </Panel.Item>
    </Panel>
  )
}

export default Role
