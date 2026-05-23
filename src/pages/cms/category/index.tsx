import { Form, Input, Popconfirm, Select, Tag, message } from 'antd'
import { useEffect, useMemo } from 'react'

import { Button, FilterForm, Panel, Table } from '@/components'
import type { CategoryItem } from '@/common/api/category'
import { addCategoryDialog } from './dialog'
import { buildCategoryTree, categoryStatusOptions, type CategoryFilterValuesType, type CategoryTreeNode } from './define'

export default function CmsCategoryPage() {
  const [form] = Form.useForm<CategoryFilterValuesType>()

  const { getData, data, loading } = $.hooks.useRequest($.api.getCategoryList, {}, true)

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
    addCategoryDialog.open().then(() => {
      message.success('新增成功')
      onSearch()
    })
  }

  function addChild(record: CategoryItem) {
    addCategoryDialog
      .open({
        initialValues: {
          parentId: record.id,
        },
      })
      .then(() => {
        message.success('新增成功')
        onSearch()
      })
  }

  function edit(record: CategoryItem) {
    addCategoryDialog
      .open({
        initialValues: record,
      })
      .then(() => {
        message.success('编辑成功')
        onSearch()
      })
  }

  async function deleteOne(record: CategoryItem) {
    await $.api.deleteCategory({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  async function moveSort(record: CategoryItem, direction: 'up' | 'down') {
    const ok = await $.api.moveCategorySort({ id: record.id, direction })
    if (!ok) {
      message.warning(direction === 'up' ? '当前栏目已在最前' : '当前栏目已在最后')
      return
    }
    message.success(direction === 'up' ? '上移成功' : '下移成功')
    await onSearch()
  }

  const flatList = data?.list ?? []
  const treeData = useMemo(() => buildCategoryTree(flatList), [flatList])
  const parentNameMap = useMemo(
    () =>
      flatList.reduce<Record<number, string>>((acc, item) => {
        acc[item.id] = item.name
        return acc
      }, {}),
    [flatList]
  )

  const columns: AntTableColumnsProps<CategoryTreeNode>[] = [
    { dataIndex: 'name', title: '栏目名称', width: 180 },
    { dataIndex: 'code', title: '栏目编码', width: 180 },
    {
      dataIndex: 'parentId',
      title: '父级栏目',
      width: 180,
      render: (value: unknown) => {
        if (value === null || value === undefined) {
          return '-'
        }
        return parentNameMap[Number(value)] ?? '-'
      },
    },
    { dataIndex: 'permission', title: '栏目权限', width: 180, ellipsis: true },
    { dataIndex: 'template', title: '栏目模板', width: 160, ellipsis: true },
    { dataIndex: 'icon', title: '栏目图标', width: 160, ellipsis: true },
    { dataIndex: 'image', title: '栏目封面', width: 180, ellipsis: true },
    { dataIndex: 'description', title: '栏目描述', ellipsis: true },
    { dataIndex: 'seo', title: 'SEO配置', width: 200, ellipsis: true },
    { dataIndex: 'sort', title: '排序值', width: 90 },
    {
      dataIndex: 'enable',
      title: '状态',
      width: 100,
      render: (value: unknown) =>
        value === '0' ? <Tag color="success">启用</Tag> : <Tag color="error">禁用</Tag>,
    },
    { dataIndex: 'createTime', title: '创建时间', width: 180 },
    {
      dataIndex: 'id',
      title: '操作',
      fixed: 'right',
      width: 320,
      render: (_value: unknown, record: CategoryItem) => {
        return (
          <div className="flex items-center gap-2">
            <Button type="link" size="small" onClick={() => addChild(record)}>
              新增子栏目
            </Button>
            <Button type="link" size="small" onClick={() => moveSort(record, 'up')}>
              上移
            </Button>
            <Button type="link" size="small" onClick={() => moveSort(record, 'down')}>
              下移
            </Button>
            <Button type="link" size="small" onClick={() => edit(record)}>
              修改
            </Button>
            <Popconfirm title="确认删除该栏目吗？删除后会一并删除子栏目" onConfirm={() => deleteOne(record)}>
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
        <FilterForm form={form} onSearch={onSearch} onReset={onReset}>
          <Form.Item label="栏目名称" name="name">
            <Input placeholder="请输入栏目名称" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="栏目编码" name="code">
            <Input placeholder="请输入栏目编码" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="enable">
            <Select placeholder="请选择状态" allowClear style={{ width: 220 }} options={categoryStatusOptions} />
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
        <Table<CategoryTreeNode>
          className="mt-2"
          rowKey="id"
          dataSource={treeData}
          loading={loading}
          columns={columns}
          pagination={false}
        />
      </Panel.Item>
    </Panel>
  )
}
