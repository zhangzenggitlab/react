import React from 'react'
import { Form, Input, InputNumber, Select, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import type { DictDataStatusType } from '@/common/api/dict'

type DictDataSaveResult = Awaited<ReturnType<typeof $.api.saveDictData>>

type DictDataFormValuesType = {
  id?: number
  dictType: string
  label: string
  value: string
  sort: number
  status: DictDataStatusType
  remark?: string
}

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<DictDataFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps>

const initialValues: DictDataFormValuesType = {
  dictType: '',
  label: '',
  value: '',
  sort: 1,
  status: '0',
  remark: '',
}

const statusOptions = [
  { label: '正常', value: '0' },
  { label: '停用', value: '1' },
]

class AddDictDataDialog extends BaseModal<ModalProps, DictDataSaveResult, Record<string, never>> {
  private formRef = React.createRef<FormInstance<DictDataFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '字典数据',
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

    return $.api.saveDictData(values)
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
          label="字典类型"
          name="dictType"
          rules={[
            { required: true, message: '字典类型不能为空' },
            { max: 100, message: '字典类型长度不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入字典类型" allowClear />
        </Form.Item>

        <Form.Item
          label="字典标签"
          name="label"
          rules={[
            { required: true, message: '字典标签不能为空' },
            { max: 100, message: '字典标签长度不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入字典标签" allowClear />
        </Form.Item>

        <Form.Item
          label="字典键值"
          name="value"
          rules={[
            { required: true, message: '字典键值不能为空' },
            { max: 100, message: '字典键值长度不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入字典键值" allowClear />
        </Form.Item>

        <Form.Item label="字典排序" name="sort" rules={[{ required: true, message: '字典排序不能为空' }]}>
          <InputNumber style={{ width: '100%' }} precision={0} min={0} placeholder="请输入字典排序" />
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

export const addDictDataDialog = new AddDictDataDialog()
