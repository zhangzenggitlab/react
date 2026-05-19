export type MenuType = '1' | '2'
export type MenuStatusType = '1' | '2'

export type MenuItem = {
  id: number
  name: string
  permission: string
  type: MenuType
  status: MenuStatusType
  parentId: number | null
  createTime: string
  children?: MenuItem[]
}

export type GetMenuListParams = {
  name?: string
  page?: number
  pageSize?: number
}

export type SaveMenuParams = {
  id?: number
  name: string
  permission: string
  type: MenuType
  status: MenuStatusType
  parentId?: number | null
}

let mockMenus: MenuItem[] = [
  {
    id: 1,
    name: '系统管理',
    permission: 'system',
    type: '1',
    status: '1',
    parentId: null,
    createTime: '2026-05-01 09:00:00',
    children: [
      {
        id: 2,
        name: '用户管理',
        permission: 'system:user:list',
        type: '1',
        status: '1',
        parentId: 1,
        createTime: '2026-05-01 09:05:00',
      },
    ],
  },
  {
    id: 2,
    name: '用户管理',
    permission: 'system:user:list',
    type: '1',
    status: '1',
    parentId: 1,
    createTime: '2026-05-01 09:05:00',
  },
  {
    id: 3,
    name: '新增用户',
    permission: 'system:user:add',
    type: '2',
    status: '1',
    parentId: 2,
    createTime: '2026-05-01 09:06:00',
  },
  {
    id: 4,
    name: '角色管理',
    permission: 'system:role:list',
    type: '1',
    status: '2',
    parentId: 1,
    createTime: '2026-05-01 09:08:00',
  },
]

function getCurrentTimeString(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hour = String(now.getHours()).padStart(2, '0')
  const minute = String(now.getMinutes()).padStart(2, '0')
  const second = String(now.getSeconds()).padStart(2, '0')
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`
}

function collectDeleteIds(id: number): Set<number> {
  const deleteIds = new Set<number>([id])
  let changed = true

  while (changed) {
    changed = false
    mockMenus.forEach((menu) => {
      if (menu.parentId !== null && deleteIds.has(menu.parentId) && !deleteIds.has(menu.id)) {
        deleteIds.add(menu.id)
        changed = true
      }
    })
  }

  return deleteIds
}

export async function getMenuList(args: GetMenuListParams = {}): Promise<RequestPage<MenuItem>> {
  const { name, page = 1, pageSize = 20 } = args
  const keyword = name?.trim().toLowerCase()
  const filtered = keyword
    ? mockMenus.filter(
        (item) => item.name.toLowerCase().includes(keyword) || item.permission.toLowerCase().includes(keyword)
      )
    : mockMenus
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
    }, 500)
  })
}

export async function saveMenu(args: SaveMenuParams): Promise<MenuItem> {
  if (typeof args.id === 'number') {
    const index = mockMenus.findIndex((item) => item.id === args.id)
    if (index > -1) {
      const current = mockMenus[index]
      const updated: MenuItem = {
        ...current,
        ...args,
        parentId: args.parentId ?? current.parentId ?? null,
      }
      mockMenus = mockMenus.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockMenus.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: MenuItem = {
    id,
    name: args.name,
    permission: args.permission,
    type: args.type,
    status: args.status,
    parentId: args.parentId ?? null,
    createTime: getCurrentTimeString(),
  }
  mockMenus = [created, ...mockMenus]

  return Promise.resolve(created)
}

export async function deleteMenu(args: { id: number }): Promise<boolean> {
  const deleteIds = collectDeleteIds(args.id)
  mockMenus = mockMenus.filter((item) => !deleteIds.has(item.id))
  return Promise.resolve(true)
}
