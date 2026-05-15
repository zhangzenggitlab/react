export type MenuType = '1' | '2'
export type MenuStatusType = '1' | '2'

export type MenuRowType = {
  id: number
  name: string
  permission: string
  type: MenuType
  status: MenuStatusType
  parentId: number | null
  createTime: string
}

export type FilterValuesType = {
  name?: string
}

export type MenuFormValuesType = {
  id?: number
  name: string
  permission: string
  type: MenuType
  status: MenuStatusType
  parentId?: number | null
}

export const menuTypeOptions: { label: string; value: MenuType }[] = [
  { label: '菜单', value: '1' },
  { label: '按钮', value: '2' },
]

export const menuStatusOptions: { label: string; value: MenuStatusType }[] = [
  { label: '启用', value: '1' },
  { label: '禁用', value: '2' },
]

export const initialMenuFormValues: MenuFormValuesType = {
  name: '',
  permission: '',
  type: '1',
  status: '1',
  parentId: null,
}
