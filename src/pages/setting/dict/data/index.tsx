import { useMemo, useState } from 'react'
import { Form, Input, Popconfirm, Select, Tag, message } from 'antd'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

import { Button, FilterForm, Panel, Table } from '@/components'
import type { DictDataItem, DictDataSearchFormValues, DictDataStatusType } from '@/common/api/dict'
import { addDictDataDialog } from './dialog'

const statusOptions = [
  { label: '正常', value: '0' },
  { label: '停用', value: '1' },
]

type DictDataRouteParams = {
  dictType?: string
}

type DictDataPageLocationState = {
  dictName?: string
  dictType?: string
}

const DictData = () => {
  const [form] = Form.useForm<DictDataSearchFormValues>()
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const navigate = useNavigate()
  const location = useLocation()
  const { dictType } = useParams<DictDataRouteParams>()

  const state = location.state as DictDataPageLocationState | null
  const currentDictType = useMemo(
    () => decodeURIComponent(dictType ?? state?.dictType ?? ''),
    [dictType, state?.dictType]
  )
  const currentDictName = state?.dictName ?? currentDictType

  const { getData, data, loading } = $.hooks.useRequest($.api.getDictDataList, {}, true)
  const { pagination, onReset, setTotal, page, pageSize, onResetSearch } = $.hooks.usePagination(onSearch)

  async function onSearch() {
    const values = form.getFieldsValue()

    getData({
      dictType: currentDictType || undefined,
      label: values.label,
      value: values.value,
      status: values.status,
      page,
      pageSize,
    }).then((res) => {
      setTotal(res.total)
    })
  }

  function add() {
    addDictDataDialog
      .open({
        initialValues: {
          dictType: currentDictType,
          status: '0',
          sort: (data?.list?.length ?? 0) + 1,
        },
      })
      .then(() => {
        message.success('新增成功')
        onSearch()
      })
  }

  function edit(record: DictDataItem) {
    addDictDataDialog
      .open({
        initialValues: record,
      })
      .then(() => {
        message.success('编辑成功')
        onSearch()
      })
  }

  async function deleteOne(record: DictDataItem) {
    await $.api.deleteDictData({ id: record.id })
    message.success('删除成功')
    await onSearch()
  }

  async function batchDelete() {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的数据')
      return
    }

    await $.api.batchDeleteDictData({ ids: selectedRowKeys.map((item) => Number(item)) })
    setSelectedRowKeys([])
    message.success('批量删除成功')
    await onSearch()
  }

  function exportData() {
    message.success('导出任务已提交（演示）')
  }

  function backToDictList() {
    navigate('/setting/dict')
  }

  const columns: AntTableColumnsProps<DictDataItem>[] = [
    { dataIndex: 'id', title: '字典编码', width: 100 },
    { dataIndex: 'label', title: '字典标签', width: 180 },
    { dataIndex: 'value', title: '字典键值', width: 180 },
    { dataIndex: 'sort', title: '字典排序', width: 110 },
    {
      dataIndex: 'status',
      title: '状态',
      width: 100,
      render: (value: unknown) => {
        const status = value as DictDataStatusType
        return status === '0' ? <Tag color="success">正常</Tag> : <Tag color="error">停用</Tag>
      },
    },
    { dataIndex: 'remark', title: '备注', ellipsis: true },
    { dataIndex: 'createTime', title: '创建时间', width: 180 },
    {
      dataIndex: 'id',
      title: '操作',
      width: 160,
      fixed: 'right',
      render: (_value: unknown, record: DictDataItem) => {
        return (
          <div className="flex items-center gap-2">
            <Button type="link" size="small" onClick={() => edit(record)}>
              修改
            </Button>
            <Popconfirm title="确认删除该字典数据吗？" onConfirm={() => deleteOne(record)}>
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
          <Form.Item label="字典标签" name="label">
            <Input placeholder="请输入字典标签" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="字典键值" name="value">
            <Input placeholder="请输入字典键值" allowClear style={{ width: 220 }} />
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select placeholder="请选择状态" allowClear style={{ width: 220 }} options={statusOptions} />
          </Form.Item>
        </FilterForm>
      </Panel.Item>

      <Panel.Item
        title={
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Button type="primary" onClick={add}>
                + 新 增
              </Button>
              <Popconfirm title="确认批量删除选中数据吗？" onConfirm={batchDelete}>
                <Button danger>批量删除</Button>
              </Popconfirm>
              <Button onClick={exportData}>导出</Button>
              <Button onClick={backToDictList}>返回</Button>
            </div>
            <div className="text-xs text-(--text-secondary)">
              当前字典：{currentDictName || '-'}（{currentDictType || '-'}）
            </div>
          </div>
        }
      >
        <Table<DictDataItem>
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

export default DictData
