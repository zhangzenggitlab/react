export type SeoConfig = {
  title: string
  keywords: string
  description: string
  canonical: string
  sitemapEnabled: boolean
  sitemapUpdateFrequency: 'daily' | 'weekly' | 'monthly'
  sitemapLastGenerated?: string
  robotsContent: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  baiduPushEnabled: boolean
  baiduSite: string
  baiduToken: string
  baiduLastPush?: string
  googleIndexingEnabled: boolean
  googleSiteUrl: string
  googleLastSubmit?: string
}

export type SaveSeoConfigParams = Partial<SeoConfig>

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

let mockSeoConfig: SeoConfig = {
  title: 'React Admin CMS - 企业内容管理平台',
  keywords: 'React, CMS, 内容管理, SEO',
  description: 'React Admin CMS 提供内容发布、分类管理、SEO 优化与多渠道收录能力。',
  canonical: 'https://example.com',
  sitemapEnabled: true,
  sitemapUpdateFrequency: 'daily',
  sitemapLastGenerated: '2026-05-22 08:00:00',
  robotsContent: `User-agent: *
Allow: /
Disallow: /admin/

Sitemap: https://example.com/sitemap.xml`,
  ogTitle: 'React Admin CMS',
  ogDescription: '一站式内容管理与 SEO 优化平台',
  ogImage: 'https://example.com/og-cover.png',
  baiduPushEnabled: true,
  baiduSite: 'https://example.com',
  baiduToken: 'baidu-token-demo',
  baiduLastPush: '2026-05-21 18:30:00',
  googleIndexingEnabled: true,
  googleSiteUrl: 'https://example.com',
  googleLastSubmit: '2026-05-21 19:00:00',
}

export async function getSeoConfig(): Promise<SeoConfig> {
  return Promise.resolve({ ...mockSeoConfig })
}

export async function saveSeoConfig(args: SaveSeoConfigParams): Promise<SeoConfig> {
  mockSeoConfig = {
    ...mockSeoConfig,
    ...args,
  }
  return Promise.resolve({ ...mockSeoConfig })
}

export async function generateSitemap(): Promise<{ time: string; urlCount: number }> {
  const time = getCurrentTimeString()
  mockSeoConfig = {
    ...mockSeoConfig,
    sitemapLastGenerated: time,
  }
  return Promise.resolve({
    time,
    urlCount: 128,
  })
}

export async function pushToBaidu(): Promise<{ time: string; successCount: number }> {
  const time = getCurrentTimeString()
  mockSeoConfig = {
    ...mockSeoConfig,
    baiduLastPush: time,
  }
  return Promise.resolve({
    time,
    successCount: 24,
  })
}

export async function submitToGoogle(): Promise<{ time: string; submittedCount: number }> {
  const time = getCurrentTimeString()
  mockSeoConfig = {
    ...mockSeoConfig,
    googleLastSubmit: time,
  }
  return Promise.resolve({
    time,
    submittedCount: 18,
  })
}
