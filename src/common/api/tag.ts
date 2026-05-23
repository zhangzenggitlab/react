export type TagStatusType = '0' | '1'

export type TagItem = {
  id: number
  tag: string
  color: string
  count: number
  enable: TagStatusType
  isHot: boolean
  autoRecommend: boolean
  aggregatePage: boolean
  createTime: string
}

export type GetTagListParams = {
  tag?: string
  enable?: TagStatusType
}

export type SaveTagParams = {
  id?: number
  tag: string
  color: string
  enable: TagStatusType
  isHot: boolean
  autoRecommend: boolean
  aggregatePage: boolean
}

let mockTags: TagItem[] = [
  {
    id: 1,
    tag: 'React',
    color: 'blue',
    count: 32,
    enable: '0',
    isHot: true,
    autoRecommend: true,
    aggregatePage: true,
    createTime: '2026-05-01 10:00:00',
  },
  {
    id: 2,
    tag: 'Vite',
    color: 'geekblue',
    count: 19,
    enable: '0',
    isHot: true,
    autoRecommend: false,
    aggregatePage: true,
    createTime: '2026-05-01 10:05:00',
  },
  {
    id: 3,
    tag: '性能优化',
    color: 'purple',
    count: 8,
    enable: '1',
    isHot: false,
    autoRecommend: false,
    aggregatePage: false,
    createTime: '2026-05-01 10:10:00',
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

export async function getTagList(args: GetTagListParams = {}): Promise<RequestPage<TagItem>> {
  const tag = args.tag?.trim().toLowerCase()
  const filtered = mockTags.filter((item) => {
    const tagHit = tag ? item.tag.toLowerCase().includes(tag) : true
    const enableHit = args.enable ? item.enable === args.enable : true
    return tagHit && enableHit
  })

  return Promise.resolve({
    total: filtered.length,
    page: 1,
    pageSize: filtered.length || 10,
    list: filtered,
  })
}

export async function saveTag(args: SaveTagParams): Promise<TagItem> {
  if (typeof args.id === 'number') {
    const current = mockTags.find((item) => item.id === args.id)
    if (current) {
      const updated: TagItem = {
        ...current,
        ...args,
      }
      mockTags = mockTags.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockTags.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: TagItem = {
    id,
    tag: args.tag,
    color: args.color,
    enable: args.enable,
    isHot: args.isHot,
    autoRecommend: args.autoRecommend,
    aggregatePage: args.aggregatePage,
    count: 0,
    createTime: getCurrentTimeString(),
  }
  mockTags = [created, ...mockTags]
  return Promise.resolve(created)
}

export async function deleteTag(args: { id: number }): Promise<boolean> {
  mockTags = mockTags.filter((item) => item.id !== args.id)
  return Promise.resolve(true)
}
