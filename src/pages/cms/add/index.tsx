import { InboxOutlined } from '@ant-design/icons'
import { Alert, DatePicker, Form, Input, Select, Switch, Upload, message } from 'antd'
import type { UploadFile, UploadProps } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { Button, Editor, Panel, type EditorRef } from '@/components'
import { cmsChannelOptions, getCmsArticleById, type CmsArticle } from '../define'

type CmsEditorFormValues = {
  directory: string
  docType: string
  title: string
  tags?: string[]
  effectiveAt: dayjs.Dayjs
  expireAt?: dayjs.Dayjs
  keywordDict?: string
  enabled: boolean
}

type CmsSubmitPayload = {
  directory: string
  docType: string
  title: string
  tags: string[]
  effectiveAt: string
  expireAt?: string
  keywordDict: string
  enabled: boolean
  attachment: string
  content: string
}

const DEFAULT_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss'

const cmsDocTypeOptions = [
  { label: '方案', value: 'plan' },
  { label: '公告', value: 'notice' },
  { label: '制度', value: 'policy' },
]

function getInitialAttachmentList(initialValues?: Partial<CmsArticle>): UploadFile[] {
  if (!initialValues?.cover) return []
  return [
    {
      uid: '-1',
      name: initialValues.cover,
      status: 'done',
      url: initialValues.cover,
    },
  ]
}

export default function CmsAddPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditMode = Boolean(id)
  const article = getCmsArticleById(id)
  const [form] = Form.useForm<CmsEditorFormValues>()
  const [editorContent] = useState(article?.content ?? '')
  const [attachmentList, setAttachmentList] = useState<UploadFile[]>(() => getInitialAttachmentList(article))
  const [editorInstance, setEditorInstance] = useState<ReturnType<EditorRef['getEditor']>>(null)
  const [showEditorError, setShowEditorError] = useState(false)

  useEffect(() => {
    if (!editorInstance) return

    const syncEditorState = () => {
      if (editorInstance.getText().trim()) {
        setShowEditorError(false)
      }
    }

    syncEditorState()
    editorInstance.on('update', syncEditorState)
    return () => {
      editorInstance.off('update', syncEditorState)
    }
  }, [editorInstance])

  const uploadProps: UploadProps = {
    maxCount: 1,
    fileList: attachmentList,
    beforeUpload: () => false,
    onChange: ({ fileList }) => setAttachmentList(fileList),
  }

  async function handleFinish(values: CmsEditorFormValues) {
    const htmlContent = editorInstance?.getHTML() ?? ''
    const plainText = editorInstance?.getText().trim() ?? ''
    if (!plainText) {
      setShowEditorError(true)
      message.warning('请输入正文内容')
      return
    }

    const payload: CmsSubmitPayload = {
      directory: values.directory,
      docType: values.docType,
      title: values.title,
      tags: values.tags ?? [],
      effectiveAt: values.effectiveAt.format(DEFAULT_TIME_FORMAT),
      expireAt: values.expireAt?.format(DEFAULT_TIME_FORMAT),
      keywordDict: values.keywordDict ?? '',
      enabled: values.enabled,
      attachment: attachmentList[0]?.name ?? '',
      content: htmlContent,
    }

    await handleSubmit(payload)
  }

  async function handleSubmit(payload: CmsSubmitPayload) {
    console.log(isEditMode ? '编辑文档参数' : '新增文档参数', isEditMode ? { id, ...payload } : payload)
    message.success(isEditMode ? '编辑成功（演示）' : '新增成功（演示）')
    navigate('/cms/content/list')
  }

  return (
    <Panel className="flex flex-col gap-4 ">
      <Panel.Item className="p-24">
        {isEditMode && !article ? (
          <Alert type="warning" showIcon message="未找到对应内容，当前展示为空表单。" className="mb-4" />
        ) : null}
        <Form<CmsEditorFormValues> form={form} layout="horizontal" colon={false} onFinish={handleFinish}>
          <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            <Form.Item<CmsEditorFormValues>
              label="归属目录"
              name="directory"
              rules={[{ required: true, message: '请选择归属目录' }]}
            >
              <Select options={cmsChannelOptions} placeholder="请选择归属目录" />
            </Form.Item>

            <Form.Item<CmsEditorFormValues>
              label="文档类型"
              name="docType"
              rules={[{ required: true, message: '请选择文档类型' }]}
            >
              <Select options={cmsDocTypeOptions} placeholder="请选择文档类型" />
            </Form.Item>

            <Form.Item<CmsEditorFormValues>
              label="标题"
              name="title"
              rules={[{ required: true, message: '请输入标题' }]}
            >
              <Input allowClear placeholder="请输入标题" />
            </Form.Item>

            <Form.Item<CmsEditorFormValues>
              label="标签"
              name="tags"
              rules={[{ required: true, message: '请输入标签' }]}
            >
              <Select mode="tags" allowClear tokenSeparators={[',']} placeholder="请输入标签" />
            </Form.Item>

            <Form.Item<CmsEditorFormValues>
              label="生效日期"
              name="effectiveAt"
              rules={[{ required: true, message: '请选择生效日期' }]}
            >
              <DatePicker showTime className="w-full" placeholder="请选择日期" />
            </Form.Item>

            <Form.Item<CmsEditorFormValues> label="过期时间" name="expireAt">
              <DatePicker showTime className="w-full" placeholder="请选择日期" />
            </Form.Item>

            <Form.Item<CmsEditorFormValues> label="关键字典" name="keywordDict">
              <Input allowClear placeholder="输入关键字典名称" />
            </Form.Item>

            <Form.Item<CmsEditorFormValues> label="启用" name="enabled" valuePropName="checked">
              <Switch />
            </Form.Item>
          </div>

          <Form.Item label="提示">
            <span className="text-[12px] text-gray-500">上传附件，支持文档、图片和视频，大小不超过100M。</span>
          </Form.Item>

          <Form.Item label="附件">
            <div className="rounded-md border border-[#f0f0f0] bg-[#fafafa] px-2 py-3">
              <Upload.Dragger {...uploadProps} className="bg-white">
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text">点击或拖拽文件到此处上传</p>
              </Upload.Dragger>
            </div>
          </Form.Item>

          <Form.Item
            label="正文"
            required
            validateStatus={showEditorError ? 'error' : ''}
            help={showEditorError ? '请输入正文内容' : ''}
          >
            <Editor content={editorContent} onEditorReady={setEditorInstance} />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 0, span: 24 }}>
            <div className="flex gap-3 justify-center">
              <Button onClick={() => navigate(-1)}>返回</Button>

              <Button type="primary" htmlType="submit">
                保存
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Panel.Item>
    </Panel>
  )
}
