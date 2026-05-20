import React from 'react'
import { Form, Input, Select, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import type { DictStatusType } from '@/common/api/dict'

type DictSaveResult = Awaited<ReturnType<typeof $.api.saveDict>>

type DictFormValuesType = {
  id?: number
  name: string
  type: string
  status: DictStatusType
  remark?: string
}

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<DictFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps>

const initialValues: DictFormValuesType = {
  name: '',
  type: '',
  status: '0',
  remark: '',
}

const statusOptions = [
  { label: '正常', value: '0' },
  { label: '停用', value: '1' },
]

class AddDictDialog extends BaseModal<ModalProps, DictSaveResult, Record<string, never>> {
  private formRef = React.createRef<FormInstance<DictFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '字典信息',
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

    return $.api.saveDict(values)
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
          label="字典名称"
          name="name"
          rules={[
            { required: true, message: '请输入字典名称' },
            { max: 30, message: '字典名称长度不能超过30个字符' },
          ]}
        >
          <Input placeholder="请输入字典名称" allowClear />
        </Form.Item>

        <Form.Item
          label="字典类型"
          name="type"
          rules={[
            { required: true, message: '请输入字典类型' },
            { max: 100, message: '字典类型长度不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入字典类型" allowClear />
        </Form.Item>

        <Form.Item label="状态" name="status" rules={[{ required: true, message: '请选择状态' }]}>
          <Select placeholder="请选择状态" options={statusOptions} />
        </Form.Item>

        <Form.Item label="备注" name="remark">
          <Input.TextArea placeholder="请输入备注" allowClear rows={3} maxLength={200} showCount />
        </Form.Item>
      </Form>
    )
  }
}

export const addDictDialog = new AddDictDialog()
