export type DepartmentItem = {
  id: number
  name: string
  sort: number
  remark?: string
  parentId: number | null
  createTime: string
}

export type GetDepartmentListParams = {
  name?: string
  page?: number
  pageSize?: number
}

export type SaveDepartmentParams = {
  id?: number
  name: string
  sort: number
  remark?: string
  parentId?: number | null
}

let mockDepartments: DepartmentItem[] = [
  {
    id: 1,
    name: '总公司',
    sort: 1,
    remark: '总部',
    parentId: null,
    createTime: '2026-05-01 09:00:00',
  },
  {
    id: 11,
    name: '研发部',
    sort: 1,
    remark: '',
    parentId: 1,
    createTime: '2026-05-01 09:10:00',
  },
  {
    id: 12,
    name: '销售部',
    sort: 2,
    remark: '',
    parentId: 1,
    createTime: '2026-05-01 09:11:00',
  },
  {
    id: 2,
    name: '华东分公司',
    sort: 2,
    remark: '',
    parentId: null,
    createTime: '2026-05-02 10:00:00',
  },
  {
    id: 21,
    name: '运营组',
    sort: 1,
    remark: '',
    parentId: 2,
    createTime: '2026-05-02 10:30:00',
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
    mockDepartments.forEach((item) => {
      if (item.parentId !== null && deleteIds.has(item.parentId) && !deleteIds.has(item.id)) {
        deleteIds.add(item.id)
        changed = true
      }
    })
  }

  return deleteIds
}

export async function getDepartmentList(
  args: GetDepartmentListParams = {}
): Promise<RequestPage<DepartmentItem>> {
  const { name, page = 1, pageSize = 20 } = args
  const keyword = name?.trim().toLowerCase()
  const filtered = keyword
    ? mockDepartments.filter((item) => item.name.toLowerCase().includes(keyword))
    : mockDepartments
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

export async function saveDepartment(args: SaveDepartmentParams): Promise<DepartmentItem> {
  if (typeof args.id === 'number') {
    const index = mockDepartments.findIndex((item) => item.id === args.id)
    if (index > -1) {
      const current = mockDepartments[index]
      const updated: DepartmentItem = {
        ...current,
        ...args,
        parentId: args.parentId ?? current.parentId ?? null,
      }
      mockDepartments = mockDepartments.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockDepartments.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: DepartmentItem = {
    id,
    name: args.name,
    sort: args.sort,
    remark: args.remark ?? '',
    parentId: args.parentId ?? null,
    createTime: getCurrentTimeString(),
  }
  mockDepartments = [created, ...mockDepartments]

  return Promise.resolve(created)
}

export async function deleteDepartment(args: { id: number }): Promise<boolean> {
  const deleteIds = collectDeleteIds(args.id)
  mockDepartments = mockDepartments.filter((item) => !deleteIds.has(item.id))
  return Promise.resolve(true)
}
