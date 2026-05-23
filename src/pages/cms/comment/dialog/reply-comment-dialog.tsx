import React from 'react'
import { Form, Input, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import type { CommentItem } from '@/common/api/comment'

type ReplySaveResult = Awaited<ReturnType<typeof $.api.replyComment>>

type ModalProps = BaseModalCreateOptions & {
  record: CommentItem
}

type RenderProps = BaseModalRenderProps<ModalProps>

type ReplyFormValues = {
  reply: string
}

class ReplyCommentDialog extends BaseModal<ModalProps, ReplySaveResult, Record<string, never>> {
  private formRef = React.createRef<FormInstance<ReplyFormValues>>()

  options: BaseModelOptionsType = {
    title: '回复评论',
    onOk: this.submit.bind(this),
  }

  constructor() {
    super({} as ModalProps)
  }

  async submit() {
    const values = await this.formRef.current?.validateFields()
    if (!values || !this.renderProps?.record) {
      return Promise.reject(new Error('表单数据获取失败'))
    }
    return $.api.replyComment({
      id: this.renderProps.record.id,
      reply: values.reply,
    })
  }

  async beforeRender(): Promise<Record<string, never>> {
    return Promise.resolve({})
  }

  renderComponent(renderProps: RenderProps) {
    const { record } = renderProps

    return (
      <Form
        ref={this.formRef}
        initialValues={{ reply: record.reply ?? '' }}
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 19 }}
      >
        <Form.Item label="用户名">
          <Input value={record.user} disabled />
        </Form.Item>
        <Form.Item label="评论内容">
          <Input.TextArea value={record.content} disabled autoSize={{ minRows: 2, maxRows: 4 }} />
        </Form.Item>
        <Form.Item
          label="回复内容"
          name="reply"
          rules={[
            { required: true, message: '请输入回复内容' },
            { max: 500, message: '回复内容不能超过500个字符' },
          ]}
        >
          <Input.TextArea placeholder="请输入回复内容" allowClear autoSize={{ minRows: 3, maxRows: 6 }} />
        </Form.Item>
      </Form>
    )
  }
}

export const replyCommentDialog = new ReplyCommentDialog()
