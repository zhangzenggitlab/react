export type CategoryStatusType = '0' | '1'

export type CategoryItem = {
  id: number
  name: string
  code: string
  parentId: number | null
  permission?: string
  template?: string
  icon?: string
  image?: string
  description?: string
  seo?: string
  sort: number
  enable: CategoryStatusType
  createTime: string
}

export type GetCategoryListParams = {
  name?: string
  code?: string
  enable?: CategoryStatusType
}

export type SaveCategoryParams = {
  id?: number
  name: string
  code: string
  parentId?: number | null
  permission?: string
  template?: string
  icon?: string
  image?: string
  description?: string
  seo?: string
  sort?: number
  enable: CategoryStatusType
}

let mockCategories: CategoryItem[] = [
  {
    id: 1,
    name: '资讯中心',
    code: 'news-center',
    parentId: null,
    permission: 'cms:category:news-center',
    template: 'news-list',
    icon: 'ReadOutlined',
    image: 'news-cover.png',
    description: '公司新闻与行业资讯',
    seo: '资讯,新闻,动态',
    sort: 1,
    enable: '0',
    createTime: '2026-05-01 10:00:00',
  },
  {
    id: 2,
    name: '公司新闻',
    code: 'company-news',
    parentId: 1,
    permission: 'cms:category:company-news',
    template: 'article-list',
    icon: 'NotificationOutlined',
    description: '公司最新动态',
    seo: '公司新闻,公告',
    sort: 1,
    enable: '0',
    createTime: '2026-05-01 10:05:00',
  },
  {
    id: 3,
    name: '行业动态',
    code: 'industry-news',
    parentId: 1,
    permission: 'cms:category:industry-news',
    template: 'article-list',
    icon: 'GlobalOutlined',
    description: '行业趋势观察',
    seo: '行业动态,趋势',
    sort: 2,
    enable: '0',
    createTime: '2026-05-01 10:10:00',
  },
  {
    id: 4,
    name: '帮助中心',
    code: 'help-center',
    parentId: null,
    permission: 'cms:category:help-center',
    template: 'help-index',
    icon: 'QuestionCircleOutlined',
    description: '使用文档与常见问题',
    seo: '帮助中心,文档',
    sort: 2,
    enable: '0',
    createTime: '2026-05-01 10:20:00',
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
    mockCategories.forEach((category) => {
      if (category.parentId !== null && deleteIds.has(category.parentId) && !deleteIds.has(category.id)) {
        deleteIds.add(category.id)
        changed = true
      }
    })
  }

  return deleteIds
}

function sortBySiblingOrder(a: CategoryItem, b: CategoryItem): number {
  if (a.parentId === b.parentId) {
    return a.sort - b.sort || a.id - b.id
  }

  if (a.parentId === null) {
    return -1
  }
  if (b.parentId === null) {
    return 1
  }

  return a.parentId - b.parentId || a.sort - b.sort || a.id - b.id
}

export async function getCategoryList(args: GetCategoryListParams = {}): Promise<RequestPage<CategoryItem>> {
  const name = args.name?.trim().toLowerCase()
  const code = args.code?.trim().toLowerCase()

  const filtered = mockCategories
    .filter((item) => {
      const nameHit = name ? item.name.toLowerCase().includes(name) : true
      const codeHit = code ? item.code.toLowerCase().includes(code) : true
      const enableHit = args.enable ? item.enable === args.enable : true
      return nameHit && codeHit && enableHit
    })
    .sort(sortBySiblingOrder)

  return Promise.resolve({
    total: filtered.length,
    page: 1,
    pageSize: filtered.length || 10,
    list: filtered,
  })
}

export async function saveCategory(args: SaveCategoryParams): Promise<CategoryItem> {
  const parentId = args.parentId && args.parentId > 0 ? args.parentId : null
  const payload = {
    ...args,
    parentId,
  }

  if (typeof args.id === 'number') {
    const index = mockCategories.findIndex((item) => item.id === args.id)
    if (index > -1) {
      const current = mockCategories[index]
      const updated: CategoryItem = {
        ...current,
        ...payload,
        sort: payload.sort ?? current.sort,
      }
      mockCategories = mockCategories.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockCategories.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: CategoryItem = {
    id,
    name: payload.name,
    code: payload.code,
    parentId: payload.parentId,
    permission: payload.permission,
    template: payload.template,
    icon: payload.icon,
    image: payload.image,
    description: payload.description,
    seo: payload.seo,
    sort: payload.sort ?? 0,
    enable: payload.enable,
    createTime: getCurrentTimeString(),
  }
  mockCategories = [created, ...mockCategories]
  return Promise.resolve(created)
}

export async function deleteCategory(args: { id: number }): Promise<boolean> {
  const deleteIds = collectDeleteIds(args.id)
  mockCategories = mockCategories.filter((item) => !deleteIds.has(item.id))
  return Promise.resolve(true)
}

export async function moveCategorySort(args: { id: number; direction: 'up' | 'down' }): Promise<boolean> {
  const current = mockCategories.find((item) => item.id === args.id)
  if (!current) {
    return Promise.resolve(false)
  }

  const siblings = mockCategories
    .filter((item) => item.parentId === current.parentId)
    .sort((a, b) => a.sort - b.sort || a.id - b.id)
  const currentIndex = siblings.findIndex((item) => item.id === current.id)
  if (currentIndex < 0) {
    return Promise.resolve(false)
  }

  const targetIndex = args.direction === 'up' ? currentIndex - 1 : currentIndex + 1
  if (targetIndex < 0 || targetIndex >= siblings.length) {
    return Promise.resolve(false)
  }

  const target = siblings[targetIndex]
  const currentSort = current.sort
  const targetSort = target.sort

  mockCategories = mockCategories.map((item) => {
    if (item.id === current.id) {
      return { ...item, sort: targetSort }
    }
    if (item.id === target.id) {
      return { ...item, sort: currentSort }
    }
    return item
  })

  return Promise.resolve(true)
}
