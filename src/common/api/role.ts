export type RoleItem = {
  id: number
  name: string
  permission: string
  sort: number
  remark?: string
  parentId: number | null
}

export type GetRoleListParams = {
  name?: string
  page?: number
  pageSize?: number
}

export type SaveRoleParams = {
  id?: number
  name: string
  permission: string
  sort: number
  remark?: string
  parentId?: number | null
}

let mockRoles: RoleItem[] = [
  {
    id: 1,
    name: '超级管理员',
    permission: 'super_admin',
    sort: 1,
    remark: '拥有全部权限',
    parentId: null,
  },
  {
    id: 2,
    name: '运营管理员',
    permission: 'ops_admin',
    sort: 2,
    remark: '运营相关权限',
    parentId: null,
  },
  {
    id: 3,
    name: '只读角色',
    permission: 'readonly',
    sort: 3,
    remark: '仅可查看',
    parentId: 2,
  },
  {
    id: 4,
    name: '普通用户',
    permission: 'user',
    sort: 4,
    remark: '',
    parentId: null,
  },
]

const roleMenuMap: Record<number, number[]> = {
  1: [1, 2, 3, 4],
  2: [2, 3],
  3: [3],
  4: [],
}

function collectDeleteIds(id: number): Set<number> {
  const deleteIds = new Set<number>([id])
  let changed = true

  while (changed) {
    changed = false
    mockRoles.forEach((role) => {
      if (role.parentId !== null && deleteIds.has(role.parentId) && !deleteIds.has(role.id)) {
        deleteIds.add(role.id)
        changed = true
      }
    })
  }

  return deleteIds
}

export async function getRoleList(args: GetRoleListParams = {}): Promise<RequestPage<RoleItem>> {
  const { name, page = 1, pageSize = 20 } = args
  const keyword = name?.trim().toLowerCase()
  const filtered = keyword
    ? mockRoles.filter(
        (item) =>
          item.name.toLowerCase().includes(keyword) || item.permission.toLowerCase().includes(keyword)
      )
    : mockRoles
  const start = (page - 1) * pageSize
  const list = filtered.slice(start, start + pageSize)

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        total: filtered.length,
        page,
        pageSize,
        list,
      })
    }, 300)
  })
}

export async function saveRole(args: SaveRoleParams): Promise<RoleItem> {
  if (typeof args.id === 'number') {
    const index = mockRoles.findIndex((item) => item.id === args.id)
    if (index > -1) {
      const current = mockRoles[index]
      const updated: RoleItem = {
        ...current,
        ...args,
        parentId: args.parentId ?? current.parentId ?? null,
      }
      mockRoles = mockRoles.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockRoles.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: RoleItem = {
    id,
    name: args.name,
    permission: args.permission,
    sort: args.sort,
    remark: args.remark ?? '',
    parentId: args.parentId ?? null,
  }
  mockRoles = [created, ...mockRoles]
  roleMenuMap[id] = []

  return Promise.resolve(created)
}

export async function deleteRole(args: { id: number }): Promise<boolean> {
  const deleteIds = collectDeleteIds(args.id)
  mockRoles = mockRoles.filter((item) => !deleteIds.has(item.id))
  deleteIds.forEach((id) => {
    delete roleMenuMap[id]
  })
  return Promise.resolve(true)
}

export async function getRoleMenuIds(args: { id: number }): Promise<number[]> {
  return Promise.resolve(roleMenuMap[args.id] ?? [])
}

export async function saveRoleMenus(args: { id: number; menuIds: number[] }): Promise<boolean> {
  roleMenuMap[args.id] = args.menuIds
  return Promise.resolve(true)
}
