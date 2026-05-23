import { Form, Input, Select, Switch, Tabs, message } from 'antd'
import type { TabsProps } from 'antd'
import { useEffect, useState } from 'react'

import { Button, Panel } from '@/components'
import type { SeoConfig } from '@/common/api/seo'
import {
  type BaiduFormValues,
  type GoogleFormValues,
  type OgFormValues,
  type RobotsFormValues,
  type SeoConfigFormValues,
  type SeoTabKey,
  type SitemapFormValues,
  sitemapFrequencyOptions,
  seoTabItems,
} from './define'

function SeoConfigPanel({
  config,
  onSaved,
}: {
  config: SeoConfig
  onSaved: () => Promise<void>
}) {
  const [form] = Form.useForm<SeoConfigFormValues>()
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    form.setFieldsValue({
      title: config.title,
      keywords: config.keywords,
      description: config.description,
      canonical: config.canonical,
    })
  }, [config, form])

  async function onFinish(values: SeoConfigFormValues) {
    setSaving(true)
    try {
      await $.api.saveSeoConfig(values)
      message.success('SEO 配置已保存')
      await onSaved()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Form form={form} layout="vertical" className="max-w-[720px]" onFinish={onFinish}>
      <Form.Item
        label="SEO标题"
        name="title"
        rules={[
          { required: true, message: '请输入 SEO 标题' },
          { max: 80, message: 'SEO 标题不能超过 80 个字符' },
        ]}
      >
        <Input allowClear placeholder="请输入 SEO 标题" maxLength={80} showCount />
      </Form.Item>
      <Form.Item
        label="SEO关键词"
        name="keywords"
        rules={[
          { required: true, message: '请输入 SEO 关键词' },
          { max: 200, message: 'SEO 关键词不能超过 200 个字符' },
        ]}
      >
        <Input allowClear placeholder="多个关键词请用逗号分隔" maxLength={200} showCount />
      </Form.Item>
      <Form.Item
        label="SEO描述"
        name="description"
        rules={[
          { required: true, message: '请输入 SEO 描述' },
          { max: 300, message: 'SEO 描述不能超过 300 个字符' },
        ]}
      >
        <Input.TextArea allowClear placeholder="请输入 SEO 描述" rows={4} maxLength={300} showCount />
      </Form.Item>
      <Form.Item
        label="Canonical URL"
        name="canonical"
        rules={[
          { required: true, message: '请输入 Canonical URL' },
          { type: 'url', message: '请输入合法的 URL 地址' },
        ]}
      >
        <Input allowClear placeholder="https://example.com/page" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={saving}>
          保存配置
        </Button>
      </Form.Item>
    </Form>
  )
}

function SitemapPanel({
  config,
  onSaved,
}: {
  config: SeoConfig
  onSaved: () => Promise<void>
}) {
  const [form] = Form.useForm<SitemapFormValues>()
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    form.setFieldsValue({
      sitemapEnabled: config.sitemapEnabled,
      sitemapUpdateFrequency: config.sitemapUpdateFrequency,
      sitemapLastGenerated: config.sitemapLastGenerated,
    })
  }, [config, form])

  async function onFinish(values: SitemapFormValues) {
    await $.api.saveSeoConfig(values)
    message.success('Sitemap 配置已保存')
    await onSaved()
  }

  async function generate() {
    setGenerating(true)
    try {
      const result = await $.api.generateSitemap()
      form.setFieldValue('sitemapLastGenerated', result.time)
      message.success(`Sitemap 已生成，共收录 ${result.urlCount} 个 URL`)
      await onSaved()
    } finally {
      setGenerating(false)
    }
  }

  return (
    <Form form={form} layout="vertical" className="max-w-[720px]" onFinish={onFinish}>
      <Form.Item label="启用 Sitemap" name="sitemapEnabled" valuePropName="checked">
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>
      <Form.Item label="更新频率" name="sitemapUpdateFrequency" rules={[{ required: true, message: '请选择更新频率' }]}>
        <Select options={sitemapFrequencyOptions} style={{ width: 220 }} />
      </Form.Item>
      <Form.Item label="最近生成时间" name="sitemapLastGenerated">
        <Input disabled placeholder="尚未生成" />
      </Form.Item>
      <Form.Item>
        <div className="flex items-center gap-3">
          <Button type="primary" htmlType="submit">
            保存配置
          </Button>
          <Button loading={generating} onClick={generate}>
            立即生成 Sitemap
          </Button>
        </div>
      </Form.Item>
    </Form>
  )
}

function RobotsPanel({
  config,
  onSaved,
}: {
  config: SeoConfig
  onSaved: () => Promise<void>
}) {
  const [form] = Form.useForm<RobotsFormValues>()
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    form.setFieldsValue({
      robotsContent: config.robotsContent,
    })
  }, [config, form])

  async function onFinish(values: RobotsFormValues) {
    setSaving(true)
    try {
      await $.api.saveSeoConfig(values)
      message.success('Robots 配置已保存')
      await onSaved()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Form form={form} layout="vertical" className="max-w-[720px]" onFinish={onFinish}>
      <Form.Item
        label="robots.txt 内容"
        name="robotsContent"
        rules={[{ required: true, message: '请输入 robots.txt 内容' }]}
      >
        <Input.TextArea allowClear placeholder="User-agent: *" rows={10} />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={saving}>
          保存 Robots
        </Button>
      </Form.Item>
    </Form>
  )
}

function OgPanel({
  config,
  onSaved,
}: {
  config: SeoConfig
  onSaved: () => Promise<void>
}) {
  const [form] = Form.useForm<OgFormValues>()
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    form.setFieldsValue({
      ogTitle: config.ogTitle,
      ogDescription: config.ogDescription,
      ogImage: config.ogImage,
    })
  }, [config, form])

  async function onFinish(values: OgFormValues) {
    setSaving(true)
    try {
      await $.api.saveSeoConfig(values)
      message.success('OG 分享配置已保存')
      await onSaved()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Form form={form} layout="vertical" className="max-w-[720px]" onFinish={onFinish}>
      <Form.Item
        label="OG 标题"
        name="ogTitle"
        rules={[
          { required: true, message: '请输入 OG 标题' },
          { max: 80, message: 'OG 标题不能超过 80 个字符' },
        ]}
      >
        <Input allowClear placeholder="请输入 OG 标题" maxLength={80} showCount />
      </Form.Item>
      <Form.Item
        label="OG 描述"
        name="ogDescription"
        rules={[
          { required: true, message: '请输入 OG 描述' },
          { max: 200, message: 'OG 描述不能超过 200 个字符' },
        ]}
      >
        <Input.TextArea allowClear placeholder="请输入 OG 描述" rows={3} maxLength={200} showCount />
      </Form.Item>
      <Form.Item
        label="OG 图片"
        name="ogImage"
        rules={[
          { required: true, message: '请输入 OG 图片地址' },
          { type: 'url', message: '请输入合法的 URL 地址' },
        ]}
      >
        <Input allowClear placeholder="https://example.com/og-cover.png" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={saving}>
          保存 OG 配置
        </Button>
      </Form.Item>
    </Form>
  )
}

function BaiduPanel({
  config,
  onSaved,
}: {
  config: SeoConfig
  onSaved: () => Promise<void>
}) {
  const [form] = Form.useForm<BaiduFormValues>()
  const [pushing, setPushing] = useState(false)

  useEffect(() => {
    form.setFieldsValue({
      baiduPushEnabled: config.baiduPushEnabled,
      baiduSite: config.baiduSite,
      baiduToken: config.baiduToken,
      baiduLastPush: config.baiduLastPush,
    })
  }, [config, form])

  async function onFinish(values: BaiduFormValues) {
    await $.api.saveSeoConfig(values)
    message.success('百度推送配置已保存')
    await onSaved()
  }

  async function push() {
    setPushing(true)
    try {
      const result = await $.api.pushToBaidu()
      form.setFieldValue('baiduLastPush', result.time)
      message.success(`百度推送成功，已提交 ${result.successCount} 条 URL`)
      await onSaved()
    } finally {
      setPushing(false)
    }
  }

  return (
    <Form form={form} layout="vertical" className="max-w-[720px]" onFinish={onFinish}>
      <Form.Item label="启用百度推送" name="baiduPushEnabled" valuePropName="checked">
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>
      <Form.Item
        label="站点地址"
        name="baiduSite"
        rules={[
          { required: true, message: '请输入站点地址' },
          { type: 'url', message: '请输入合法的 URL 地址' },
        ]}
      >
        <Input allowClear placeholder="https://example.com" />
      </Form.Item>
      <Form.Item label="推送 Token" name="baiduToken" rules={[{ required: true, message: '请输入百度推送 Token' }]}>
        <Input allowClear placeholder="请输入百度站长平台 Token" />
      </Form.Item>
      <Form.Item label="最近推送时间" name="baiduLastPush">
        <Input disabled placeholder="尚未推送" />
      </Form.Item>
      <Form.Item>
        <div className="flex items-center gap-3">
          <Button type="primary" htmlType="submit">
            保存配置
          </Button>
          <Button loading={pushing} onClick={push}>
            立即推送到百度
          </Button>
        </div>
      </Form.Item>
    </Form>
  )
}

function GooglePanel({
  config,
  onSaved,
}: {
  config: SeoConfig
  onSaved: () => Promise<void>
}) {
  const [form] = Form.useForm<GoogleFormValues>()
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    form.setFieldsValue({
      googleIndexingEnabled: config.googleIndexingEnabled,
      googleSiteUrl: config.googleSiteUrl,
      googleLastSubmit: config.googleLastSubmit,
    })
  }, [config, form])

  async function onFinish(values: GoogleFormValues) {
    await $.api.saveSeoConfig(values)
    message.success('Google 收录配置已保存')
    await onSaved()
  }

  async function submit() {
    setSubmitting(true)
    try {
      const result = await $.api.submitToGoogle()
      form.setFieldValue('googleLastSubmit', result.time)
      message.success(`Google 收录提交成功，已提交 ${result.submittedCount} 条 URL`)
      await onSaved()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Form form={form} layout="vertical" className="max-w-[720px]" onFinish={onFinish}>
      <Form.Item label="启用 Google 收录" name="googleIndexingEnabled" valuePropName="checked">
        <Switch checkedChildren="开启" unCheckedChildren="关闭" />
      </Form.Item>
      <Form.Item
        label="站点 URL"
        name="googleSiteUrl"
        rules={[
          { required: true, message: '请输入站点 URL' },
          { type: 'url', message: '请输入合法的 URL 地址' },
        ]}
      >
        <Input allowClear placeholder="https://example.com" />
      </Form.Item>
      <Form.Item label="最近提交时间" name="googleLastSubmit">
        <Input disabled placeholder="尚未提交" />
      </Form.Item>
      <Form.Item>
        <div className="flex items-center gap-3">
          <Button type="primary" htmlType="submit">
            保存配置
          </Button>
          <Button loading={submitting} onClick={submit}>
            提交到 Google
          </Button>
        </div>
      </Form.Item>
    </Form>
  )
}

export default function CmsSeoPage() {
  const [activeKey, setActiveKey] = useState<SeoTabKey>('config')
  const { getData, data, loading } = $.hooks.useRequest($.api.getSeoConfig, {}, true)

  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    void getData()
  }, [])
  /* eslint-enable react-hooks/exhaustive-deps */

  async function reloadConfig() {
    await getData()
  }

  const tabItems: TabsProps['items'] = seoTabItems.map((item) => ({
    key: item.key,
    label: item.label,
    children: data ? (
      item.key === 'config' ? (
        <SeoConfigPanel config={data} onSaved={reloadConfig} />
      ) : item.key === 'sitemap' ? (
        <SitemapPanel config={data} onSaved={reloadConfig} />
      ) : item.key === 'robots' ? (
        <RobotsPanel config={data} onSaved={reloadConfig} />
      ) : item.key === 'og' ? (
        <OgPanel config={data} onSaved={reloadConfig} />
      ) : item.key === 'baidu' ? (
        <BaiduPanel config={data} onSaved={reloadConfig} />
      ) : (
        <GooglePanel config={data} onSaved={reloadConfig} />
      )
    ) : null,
  }))

  return (
    <Panel>
      <Panel.Item title="SEO 管理" titleBlock>
        <Tabs activeKey={activeKey} items={tabItems} onChange={(key) => setActiveKey(key as SeoTabKey)} />
        {loading && !data ? <div className="py-8 text-center text-[#999]">加载中...</div> : null}
      </Panel.Item>
    </Panel>
  )
}
