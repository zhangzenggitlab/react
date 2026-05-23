import React from 'react'
import { Form, Input, Select, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import {
  booleanOptions,
  colorOptions,
  initialTagFormValues,
  tagStatusOptions,
  type TagFormValuesType,
} from '../define'

type TagSaveResult = Awaited<ReturnType<typeof $.api.saveTag>>

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<TagFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps>

class AddTagDialog extends BaseModal<ModalProps, TagSaveResult, Record<string, never>> {
  private formRef = React.createRef<FormInstance<TagFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '标签信息',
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
    return $.api.saveTag(values)
  }

  async beforeRender(): Promise<Record<string, never>> {
    return Promise.resolve({})
  }

  renderComponent(renderProps: RenderProps) {
    const { initialValues } = renderProps

    return (
      <Form
        ref={this.formRef}
        initialValues={{ ...initialTagFormValues, ...initialValues }}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 18 }}
      >
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <Form.Item
          label="标签名称"
          name="tag"
          rules={[
            { required: true, message: '请输入标签名称' },
            { max: 30, message: '标签名称长度不能超过30个字符' },
          ]}
        >
          <Input placeholder="请输入标签名称" allowClear />
        </Form.Item>

        <Form.Item label="标签颜色" name="color" rules={[{ required: true, message: '请选择标签颜色' }]}>
          <Select placeholder="请选择标签颜色" options={colorOptions} />
        </Form.Item>

        <Form.Item label="状态" name="enable" rules={[{ required: true, message: '请选择状态' }]}>
          <Select placeholder="请选择状态" options={tagStatusOptions} />
        </Form.Item>

        <Form.Item label="热门标签" name="isHot" rules={[{ required: true, message: '请选择是否热门标签' }]}>
          <Select placeholder="请选择是否热门标签" options={booleanOptions} />
        </Form.Item>

        <Form.Item
          label="自动推荐"
          name="autoRecommend"
          rules={[{ required: true, message: '请选择是否自动推荐' }]}
        >
          <Select placeholder="请选择是否自动推荐" options={booleanOptions} />
        </Form.Item>

        <Form.Item
          label="标签聚合页"
          name="aggregatePage"
          rules={[{ required: true, message: '请选择是否展示标签聚合页' }]}
        >
          <Select placeholder="请选择是否展示标签聚合页" options={booleanOptions} />
        </Form.Item>
      </Form>
    )
  }
}

export const addTagDialog = new AddTagDialog()
