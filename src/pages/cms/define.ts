import editorTutorialHtml from '@/pages/editor/text'

export type CmsStatus = 'draft' | 'published'

export type CmsArticle = {
  id: number
  channel: string
  title: string
  author: string
  publishAt: string
  keywords: string[]
  digest: string
  top: boolean
  status: CmsStatus
  content: string
  cover?: string
}

export const cmsChannelOptions = [
  { label: '公司新闻', value: 'company-news' },
  { label: '行业动态', value: 'industry-news' },
  { label: '产品公告', value: 'product-notice' },
  { label: '帮助文档', value: 'help-doc' },
]

export const cmsStatusOptions = [
  { label: '草稿', value: 'draft' },
  { label: '已发布', value: 'published' },
]

export const cmsStatusTagMap: Record<CmsStatus, string> = {
  draft: '草稿',
  published: '已发布',
}

export const cmsMockList: CmsArticle[] = [
  {
    id: 1001,
    channel: 'company-news',
    title: 'React Admin 3.0 发布说明',
    author: '管理员',
    publishAt: '2026-05-20 10:30:00',
    keywords: ['发布说明', '版本更新'],
    digest: '本次版本重点升级了富文本、权限与菜单体验。',
    top: true,
    status: 'published',
    content: editorTutorialHtml,
    cover: 'release-cover.png',
  },
  {
    id: 1002,
    channel: 'help-doc',
    title: '内容发布流程规范',
    author: '运营小组',
    publishAt: '2026-05-21 14:12:00',
    keywords: ['流程', '规范'],
    digest: '统一新增、审核、发布流程，提升内容质量。',
    top: false,
    status: 'draft',
    content: editorTutorialHtml,
  },
]

export function getChannelLabel(value: string) {
  return cmsChannelOptions.find((item) => item.value === value)?.label ?? value
}

export function getCmsArticleById(id?: string) {
  const articleId = Number(id)
  return cmsMockList.find((item) => item.id === articleId)
}
