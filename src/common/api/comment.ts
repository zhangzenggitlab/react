export type CommentStatus = 'pending' | 'approved' | 'rejected'

export type CommentItem = {
  id: number
  user: string
  content: string
  time: string
  status: CommentStatus
  ip: string
  likes: number
  reports: number
  reply?: string
  replyTime?: string
  hasSensitiveWord: boolean
}

export type GetCommentListParams = {
  user?: string
  content?: string
  status?: CommentStatus
  ip?: string
}

export type ReviewCommentParams = {
  id: number
  status: Extract<CommentStatus, 'approved' | 'rejected'>
}

export type ReplyCommentParams = {
  id: number
  reply: string
}

export type HandleReportParams = {
  id: number
  action: 'dismiss' | 'confirm'
}

let sensitiveWords: string[] = ['垃圾', '骗子', '广告']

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

export function containsSensitiveWord(content: string, words: string[] = sensitiveWords): boolean {
  const normalized = content.toLowerCase()
  return words.some((word) => normalized.includes(word.toLowerCase()))
}

export function maskSensitiveWords(content: string, words: string[] = sensitiveWords): string {
  let result = content
  words.forEach((word) => {
    if (!word) {
      return
    }
    const pattern = new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
    result = result.replace(pattern, '*'.repeat(word.length))
  })
  return result
}

let mockComments: CommentItem[] = [
  {
    id: 1,
    user: '张三',
    content: '这篇文章写得很详细，学到了很多。',
    time: '2026-05-20 09:12:00',
    status: 'approved',
    ip: '192.168.1.10',
    likes: 12,
    reports: 0,
    hasSensitiveWord: false,
  },
  {
    id: 2,
    user: '李四',
    content: '这个产品是垃圾，大家别买。',
    time: '2026-05-20 10:05:00',
    status: 'pending',
    ip: '10.0.0.23',
    likes: 1,
    reports: 3,
    hasSensitiveWord: true,
  },
  {
    id: 3,
    user: '王五',
    content: '有没有更详细的部署文档？',
    time: '2026-05-21 14:20:00',
    status: 'pending',
    ip: '172.16.0.8',
    likes: 5,
    reports: 0,
    hasSensitiveWord: false,
  },
  {
    id: 4,
    user: '赵六',
    content: '加微信看广告，低价出售源码。',
    time: '2026-05-21 16:40:00',
    status: 'rejected',
    ip: '203.0.113.45',
    likes: 0,
    reports: 8,
    hasSensitiveWord: true,
  },
  {
    id: 5,
    user: '运营同学',
    content: '感谢反馈，我们会在下个版本补充示例。',
    time: '2026-05-21 15:00:00',
    status: 'approved',
    ip: '192.168.1.20',
    likes: 8,
    reports: 0,
    reply: '已收到，文档更新后会第一时间通知。',
    replyTime: '2026-05-21 15:05:00',
    hasSensitiveWord: false,
  },
]

export async function getCommentList(args: GetCommentListParams = {}): Promise<RequestPage<CommentItem>> {
  const user = args.user?.trim().toLowerCase()
  const content = args.content?.trim().toLowerCase()
  const ip = args.ip?.trim()

  const filtered = mockComments.filter((item) => {
    const userHit = user ? item.user.toLowerCase().includes(user) : true
    const contentHit = content ? item.content.toLowerCase().includes(content) : true
    const statusHit = args.status ? item.status === args.status : true
    const ipHit = ip ? item.ip.includes(ip) : true
    return userHit && contentHit && statusHit && ipHit
  })

  return Promise.resolve({
    total: filtered.length,
    page: 1,
    pageSize: filtered.length || 10,
    list: filtered,
  })
}

export async function reviewComment(args: ReviewCommentParams): Promise<CommentItem> {
  const current = mockComments.find((item) => item.id === args.id)
  if (!current) {
    return Promise.reject(new Error('评论不存在'))
  }

  const updated: CommentItem = {
    ...current,
    status: args.status,
  }
  mockComments = mockComments.map((item) => (item.id === args.id ? updated : item))
  return Promise.resolve(updated)
}

export async function replyComment(args: ReplyCommentParams): Promise<CommentItem> {
  const current = mockComments.find((item) => item.id === args.id)
  if (!current) {
    return Promise.reject(new Error('评论不存在'))
  }

  const updated: CommentItem = {
    ...current,
    reply: args.reply.trim(),
    replyTime: getCurrentTimeString(),
  }
  mockComments = mockComments.map((item) => (item.id === args.id ? updated : item))
  return Promise.resolve(updated)
}

export async function likeComment(args: { id: number }): Promise<CommentItem> {
  const current = mockComments.find((item) => item.id === args.id)
  if (!current) {
    return Promise.reject(new Error('评论不存在'))
  }

  const updated: CommentItem = {
    ...current,
    likes: current.likes + 1,
  }
  mockComments = mockComments.map((item) => (item.id === args.id ? updated : item))
  return Promise.resolve(updated)
}

export async function handleReport(args: HandleReportParams): Promise<CommentItem> {
  const current = mockComments.find((item) => item.id === args.id)
  if (!current) {
    return Promise.reject(new Error('评论不存在'))
  }

  const updated: CommentItem = {
    ...current,
    reports: 0,
    status: args.action === 'confirm' ? 'rejected' : current.status,
  }
  mockComments = mockComments.map((item) => (item.id === args.id ? updated : item))
  return Promise.resolve(updated)
}

export async function getSensitiveWords(): Promise<string[]> {
  return Promise.resolve([...sensitiveWords])
}

export async function saveSensitiveWords(args: { words: string[] }): Promise<string[]> {
  sensitiveWords = [...new Set(args.words.map((item) => item.trim()).filter(Boolean))]
  mockComments = mockComments.map((item) => ({
    ...item,
    hasSensitiveWord: containsSensitiveWord(item.content),
  }))
  return Promise.resolve([...sensitiveWords])
}

export async function deleteComment(args: { id: number }): Promise<boolean> {
  mockComments = mockComments.filter((item) => item.id !== args.id)
  return Promise.resolve(true)
}
