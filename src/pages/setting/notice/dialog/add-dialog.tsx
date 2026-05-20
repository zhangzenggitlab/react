import React from 'react'
import { Form, Input, Select, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import type { NoticeFormValues, NoticeStatusType, NoticeType } from '@/common/api/notice'

type NoticeSaveResult = Awaited<ReturnType<typeof $.api.saveNotice>>

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<NoticeFormValues>
}

type RenderProps = BaseModalRenderProps<ModalProps>

const initialValues: NoticeFormValues = {
  title: '',
  type: '1',
  content: '',
  status: '0',
}

const typeOptions: { label: string; value: NoticeType }[] = [
  { label: '通知', value: '1' },
  { label: '公告', value: '2' },
]

const statusOptions: { label: string; value: NoticeStatusType }[] = [
  { label: '正常', value: '0' },
  { label: '关闭', value: '1' },
]

class AddNoticeDialog extends BaseModal<ModalProps, NoticeSaveResult, Record<string, never>> {
  private formRef = React.createRef<FormInstance<NoticeFormValues>>()

  options: BaseModelOptionsType = {
    title: '公告通知',
    onOk: this.submit.bind(this),
  }

  constructor() {
    super({} as ModalProps)
  }

  async submit() {
    const values = await this.formRef.current?.validateFields()
    if (!values) {
      return Promise.reject(new Error('表单数据获取失败'))
    }
    return $.api.saveNotice(values)
  }

  async beforeRender(): Promise<Record<string, never>> {
    return Promise.resolve({})
  }

  renderComponent(renderProps: RenderProps) {
    const { initialValues: formInitialValues } = renderProps

    return (
      <Form
        ref={this.formRef}
        initialValues={{ ...initialValues, ...formInitialValues }}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 18 }}
      >
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <Form.Item
          label="公告标题"
          name="title"
          rules={[
            { required: true, message: '请输入公告标题' },
            { max: 80, message: '公告标题长度不能超过80个字符' },
          ]}
        >
          <Input placeholder="请输入公告标题" allowClear />
        </Form.Item>

        <Form.Item label="公告类型" name="type" rules={[{ required: true, message: '请选择公告类型' }]}>
          <Select placeholder="请选择公告类型" options={typeOptions} />
        </Form.Item>

        <Form.Item label="状态" name="status" rules={[{ required: true, message: '请选择状态' }]}>
          <Select placeholder="请选择状态" options={statusOptions} />
        </Form.Item>

        <Form.Item
          label="公告内容"
          name="content"
          rules={[
            { required: true, message: '请输入公告内容' },
            { max: 1000, message: '公告内容长度不能超过1000个字符' },
          ]}
        >
          <Input.TextArea placeholder="请输入公告内容" allowClear rows={6} maxLength={1000} showCount />
        </Form.Item>
      </Form>
    )
  }
}

export const addNoticeDialog = new AddNoticeDialog()
