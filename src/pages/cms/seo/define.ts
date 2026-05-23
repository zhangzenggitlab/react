import type { SeoConfig } from '@/common/api/seo'

export type SeoTabKey = 'config' | 'sitemap' | 'robots' | 'og' | 'baidu' | 'google'

export type SeoConfigFormValues = Pick<SeoConfig, 'title' | 'keywords' | 'description' | 'canonical'>

export type SitemapFormValues = Pick<SeoConfig, 'sitemapEnabled' | 'sitemapUpdateFrequency' | 'sitemapLastGenerated'>

export type RobotsFormValues = Pick<SeoConfig, 'robotsContent'>

export type OgFormValues = Pick<SeoConfig, 'ogTitle' | 'ogDescription' | 'ogImage'>

export type BaiduFormValues = Pick<SeoConfig, 'baiduPushEnabled' | 'baiduSite' | 'baiduToken' | 'baiduLastPush'>

export type GoogleFormValues = Pick<
  SeoConfig,
  'googleIndexingEnabled' | 'googleSiteUrl' | 'googleLastSubmit'
>

export const sitemapFrequencyOptions = [
  { label: '每日', value: 'daily' },
  { label: '每周', value: 'weekly' },
  { label: '每月', value: 'monthly' },
]

export const seoTabItems: { key: SeoTabKey; label: string }[] = [
  { key: 'config', label: 'SEO配置' },
  { key: 'sitemap', label: 'Sitemap' },
  { key: 'robots', label: 'Robots' },
  { key: 'og', label: 'OG分享' },
  { key: 'baidu', label: '百度推送' },
  { key: 'google', label: 'Google收录' },
]
