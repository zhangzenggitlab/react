import React from 'react'
import { Form, Input, Popconfirm, Tag, message } from 'antd'

import { Button, FilterForm, Panel, Table } from '@/components'
import { AddMenuDialog } from './dialog'
import { type FilterValuesType, type MenuRowType } from './define'

type MenuTableActions = {
  addChild: (record: MenuRowType) => void
  edit: (record: MenuRowType) => void
  deleteMenu: (record: MenuRowType) => Promise<void>
}

function getMenuTableColumns(actions: MenuTableActions): AntTableColumnsProps<MenuRowType>[] {
  return [
    { dataIndex: 'name', title: '名称' },
    { dataIndex: 'permission', title: '权限码' },
    {
      dataIndex: 'type',
      title: '类型',
      render: (value: unknown) => {
        return value === '1' ? <Tag color="success">菜单</Tag> : <Tag color="error">按钮</Tag>
      },
    },
    {
      dataIndex: 'status',
      title: '状态',
      render: (value: unknown) => {
        return value === '1' ? <Tag color="success">启用</Tag> : <Tag color="error">禁用</Tag>
      },
    },
    { dataIndex: 'createTime', title: '创建时间' },
    {
      width: 260,
      dataIndex: 'id',
      title: '操作',
      fixed: 'right',
      render: (_value: unknown, record: MenuRowType) => {
        return (
          <div className="flex items-center gap-2">
            <Button type="link" size="small" onClick={() => actions.addChild(record)}>
              新增子菜单
            </Button>
            <Button type="link" size="small" onClick={() => actions.edit(record)}>
              编辑
            </Button>
            <Popconfirm title="确认删除吗？" onConfirm={() => actions.deleteMenu(record)}>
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

function Menu(): BaseFc<unknown, { title: string }> {
  const [form] = Form.useForm<FilterValuesType>()

  const { getData, data, loading } = $.hooks.useRequest($.api.getMenuList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize } = $.hooks.usePagination(onSearch)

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
    AddMenuDialog.open().then(() => {
      message.success('新增成功')
      onSearch()
    })
  }

  function addChild(record: MenuRowType) {
    AddMenuDialog.open({
      form: {
        parentId: record.id,
      },
    }).then(() => {
      message.success('新增成功')
      onSearch()
    })
  }

  function edit(record: MenuRowType) {
    AddMenuDialog.open({
      form: {
        ...record,
      },
    }).then(() => {
      message.success('编辑成功')
      onSearch()
    })
  }

  async function deleteMenu(record: MenuRowType) {
    await $.api.deleteMenu({
      id: record.id,
    })
    message.success('删除成功')
    await onSearch()
  }

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item>
        <FilterForm form={form} onSearch={onSearch} onReset={onReset}>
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
        <Table<MenuRowType>
          className="mt-2"
          dataSource={data?.list ?? []}
          loading={loading}
          columns={getMenuTableColumns({ addChild, edit, deleteMenu })}
          pagination={pagination}
          scroll={{ x: 1200 }}
        />
      </Panel.Item>
    </Panel>
  )
}

export default Menu

Menu.beforeEnter = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        title: '菜单管理',
      })
    }, 1200)
  })
}
