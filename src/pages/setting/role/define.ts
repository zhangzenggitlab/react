export type RoleRowType = {
  id: number
  name: string
  permission: string
  sort: number
  remark?: string
  parentId: number | null
}

export type FilterValuesType = {
  name?: string
}

export type RoleFormValuesType = {
  id?: number
  name: string
  permission: string
  sort: number
  remark?: string
  parentId?: number | null
}

export const initialRoleFormValues: RoleFormValuesType = {
  name: '',
  permission: '',
  sort: 0,
  remark: '',
  parentId: null,
}

export type ParentRoleTreeNodeType = {
  id: number
  name: string
  parentId: number | null
}

export function getParentRoleTreeData(
  roles: RoleRowType[],
  options?: { excludeId?: number }
): ParentRoleTreeNodeType[] {
  const excludeIds = new Set<number>()

  if (options?.excludeId !== undefined) {
    const collectDescendants = (parentId: number) => {
      roles.forEach((role) => {
        if (role.parentId === parentId && !excludeIds.has(role.id)) {
          excludeIds.add(role.id)
          collectDescendants(role.id)
        }
      })
    }

    excludeIds.add(options.excludeId)
    collectDescendants(options.excludeId)
  }

  return roles
    .filter((role) => !excludeIds.has(role.id))
    .map((role) => ({
      id: role.id,
      name: role.name,
      parentId: role.parentId,
    }))
}

export function buildMenuTreeData(
  menus: { id: number; name: string; parentId: number | null }[]
): { id: number; name: string; parentId: number | null }[] {
  return menus.map((menu) => ({
    id: menu.id,
    name: menu.name,
    parentId: menu.parentId,
  }))
}
