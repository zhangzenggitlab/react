import type { Dayjs } from 'dayjs'

export type NoticeType = '1' | '2'
export type NoticeStatusType = '0' | '1'

export type NoticeItem = {
  id: number
  title: string
  type: NoticeType
  content: string
  status: NoticeStatusType
  createBy: string
  createTime: string
}

export type GetNoticeListParams = {
  title?: string
  createBy?: string
  type?: NoticeType
  page?: number
  pageSize?: number
}

export type SaveNoticeParams = {
  id?: number
  title: string
  type: NoticeType
  content: string
  status: NoticeStatusType
}

export type NoticeSearchFormValues = {
  title?: string
  createBy?: string
  type?: NoticeType
}

export type NoticeFormValues = {
  id?: number
  title: string
  type: NoticeType
  content: string
  status: NoticeStatusType
}

export type NoticeFilterByDateFormValues = NoticeSearchFormValues & {
  createTimeRange?: [Dayjs, Dayjs]
}

let mockNotices: NoticeItem[] = [
  {
    id: 3,
    title: '春节前夕工作提醒',
    type: '2',
    content: '请各部门在节前完成系统巡检和数据备份。',
    status: '0',
    createBy: 'admin',
    createTime: '2026-03-24 10:30:12',
  },
  {
    id: 2,
    title: '2017-07-01 系统改造说明',
    type: '2',
    content: '系统将于本周进行升级维护，期间可能出现短时不可用。',
    status: '0',
    createBy: 'admin',
    createTime: '2026-03-24 09:20:41',
  },
  {
    id: 1,
    title: '温馨提醒：01-07 任何重要操作先在测试环境验证',
    type: '1',
    content: '涉及配置变更、权限调整等操作，请先在测试环境验证。',
    status: '0',
    createBy: 'admin',
    createTime: '2026-03-24 08:11:09',
  },
]

function formatDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(
    2,
    '0'
  )} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(
    date.getSeconds()
  ).padStart(2, '0')}`
}

export async function getNoticeList(args: GetNoticeListParams = {}): Promise<RequestPage<NoticeItem>> {
  const { title, createBy, type, page = 1, pageSize = 10 } = args
  const titleKeyword = title?.trim().toLowerCase()
  const createByKeyword = createBy?.trim().toLowerCase()

  const filtered = mockNotices.filter((item) => {
    const matchTitle = titleKeyword ? item.title.toLowerCase().includes(titleKeyword) : true
    const matchCreateBy = createByKeyword ? item.createBy.toLowerCase().includes(createByKeyword) : true
    const matchType = type ? item.type === type : true
    return matchTitle && matchCreateBy && matchType
  })

  const sorted = [...filtered].sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime())
  const start = (page - 1) * pageSize
  const list = sorted.slice(start, start + pageSize)

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        total: sorted.length,
        page,
        pageSize,
        list,
      })
    }, 300)
  })
}

export async function saveNotice(args: SaveNoticeParams): Promise<NoticeItem> {
  if (typeof args.id === 'number') {
    const current = mockNotices.find((item) => item.id === args.id)
    if (current) {
      const updated: NoticeItem = { ...current, ...args }
      mockNotices = mockNotices.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockNotices.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: NoticeItem = {
    id,
    title: args.title,
    type: args.type,
    content: args.content,
    status: args.status,
    createBy: 'admin',
    createTime: formatDate(new Date()),
  }
  mockNotices = [created, ...mockNotices]
  return Promise.resolve(created)
}

export async function deleteNotice(args: { id: number }): Promise<boolean> {
  mockNotices = mockNotices.filter((item) => item.id !== args.id)
  return Promise.resolve(true)
}

export async function batchDeleteNotice(args: { ids: number[] }): Promise<boolean> {
  const idSet = new Set(args.ids)
  mockNotices = mockNotices.filter((item) => !idSet.has(item.id))
  return Promise.resolve(true)
}
