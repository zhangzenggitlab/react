import React from 'react'
import { TreeSelect } from 'antd'

import { getParentMenuTreeData } from '../define'

type ParentMenuSelectProps = {
  excludeId?: number
  value?: number | null
  onChange?: (value: number | null) => void
}

export function ParentMenuSelect({ excludeId, value, onChange }: ParentMenuSelectProps) {
  const { getData, data, loading } = $.hooks.useRequest($.api.getMenuList, {}, false)

  React.useEffect(() => {
    getData({ page: 1, pageSize: 9999 })
  }, [getData])

  const treeData = React.useMemo(
    () => getParentMenuTreeData(data?.list ?? [], { excludeId }),
    [data?.list, excludeId]
  )

  return (
    <TreeSelect
      value={value ?? undefined}
      onChange={(nextValue) => onChange?.(nextValue ?? null)}
      allowClear
      placeholder="请选择父级菜单（不选则为顶级）"
      loading={loading}
      treeData={treeData}
      treeDataSimpleMode={{ id: 'id', pId: 'parentId', rootPId: null }}
      fieldNames={{ label: 'name', value: 'id' }}
      treeDefaultExpandAll
    />
  )
}
