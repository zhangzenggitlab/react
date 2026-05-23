import React from 'react'
import { Form, Input, Tag, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'

type SaveResult = Awaited<ReturnType<typeof $.api.saveSensitiveWords>>

type ModalProps = BaseModalCreateOptions

type RenderProps = BaseModalRenderProps<ModalProps>

type SensitiveWordFormValues = {
  wordsText: string
}

class SensitiveWordDialog extends BaseModal<ModalProps, SaveResult, { wordsText: string }> {
  private formRef = React.createRef<FormInstance<SensitiveWordFormValues>>()

  options: BaseModelOptionsType = {
    title: '敏感词配置',
    width: 560,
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

    const words = values.wordsText
      .split(/[,，\n]/)
      .map((item) => item.trim())
      .filter(Boolean)

    return $.api.saveSensitiveWords({ words })
  }

  async beforeRender(): Promise<{ wordsText: string }> {
    const words = await $.api.getSensitiveWords()
    return {
      wordsText: words.join('，'),
    }
  }

  renderComponent(renderProps: RenderProps & { wordsText: string }) {
    return (
      <Form ref={this.formRef} initialValues={{ wordsText: renderProps.wordsText }} layout="vertical">
        <Form.Item
          label="敏感词列表"
          name="wordsText"
          extra="多个敏感词请用中文逗号、英文逗号或换行分隔。命中敏感词的评论会自动标记并进入审核。"
          rules={[{ required: true, message: '请输入敏感词' }]}
        >
          <Input.TextArea placeholder="例如：垃圾，骗子，广告" allowClear autoSize={{ minRows: 5, maxRows: 10 }} />
        </Form.Item>
        <div className="flex flex-wrap gap-2">
          {(renderProps.wordsText || '')
            .split(/[,，\n]/)
            .map((item) => item.trim())
            .filter(Boolean)
            .map((word) => (
              <Tag key={word} color="volcano">
                {word}
              </Tag>
            ))}
        </div>
      </Form>
    )
  }
}

export const sensitiveWordDialog = new SensitiveWordDialog()
