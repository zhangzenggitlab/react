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

export type ParentMenuTreeNodeType = {
  id: number
  name: string
  parentId: number | null
}

/** 构建父级菜单树数据（仅菜单类型，编辑时排除自身及子级） */
export function getParentMenuTreeData(
  menus: MenuRowType[],
  options?: { excludeId?: number }
): ParentMenuTreeNodeType[] {
  const excludeIds = new Set<number>()

  if (options?.excludeId !== undefined) {
    const collectDescendants = (parentId: number) => {
      menus.forEach((menu) => {
        if (menu.parentId === parentId && !excludeIds.has(menu.id)) {
          excludeIds.add(menu.id)
          collectDescendants(menu.id)
        }
      })
    }

    excludeIds.add(options.excludeId)
    collectDescendants(options.excludeId)
  }

  return menus
    .filter((menu) => menu.type === '1' && !excludeIds.has(menu.id))
    .map((menu) => ({
      id: menu.id,
      name: menu.name,
      parentId: menu.parentId,
    }))
}
