import React from 'react'
import { Form, Input, InputNumber, Select, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import type { OperLogBusinessType, OperLogStatusType } from '@/common/api/log'

type OperLogSaveResult = Awaited<ReturnType<typeof $.api.saveOperLog>>

type OperLogFormValuesType = {
  id?: number
  title: string
  businessType: OperLogBusinessType
  method: string
  requestMethod: string
  operName: string
  operIp: string
  operLocation: string
  operUrl: string
  operParam?: string
  jsonResult?: string
  status: OperLogStatusType
  costTime: number
}

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<OperLogFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps>

const businessTypeOptions = [
  { label: '查询', value: '0' },
  { label: '新增', value: '1' },
  { label: '修改', value: '2' },
  { label: '删除', value: '3' },
  { label: '导入', value: '4' },
  { label: '导出', value: '5' },
]

const statusOptions = [
  { label: '正常', value: '0' },
  { label: '异常', value: '1' },
]

const initialValues: OperLogFormValuesType = {
  title: '',
  businessType: '0',
  method: '',
  requestMethod: 'GET',
  operName: '',
  operIp: '',
  operLocation: '',
  operUrl: '',
  operParam: '',
  jsonResult: '',
  status: '0',
  costTime: 1,
}

class AddOperLogDialog extends BaseModal<ModalProps, OperLogSaveResult, Record<string, never>> {
  private formRef = React.createRef<FormInstance<OperLogFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '操作日志',
    onOk: this.submit.bind(this),
    width: 760,
  }

  constructor() {
    super({} as ModalProps)
  }

  async submit() {
    const values = await this.formRef.current?.validateFields()
    if (!values) {
      return Promise.reject(new Error('表单数据获取失败'))
    }
    return $.api.saveOperLog(values)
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
          label="系统模块"
          name="title"
          rules={[
            { required: true, message: '请输入系统模块' },
            { max: 50, message: '系统模块长度不能超过50个字符' },
          ]}
        >
          <Input placeholder="请输入系统模块" allowClear />
        </Form.Item>

        <Form.Item label="操作类型" name="businessType" rules={[{ required: true, message: '请选择操作类型' }]}>
          <Select placeholder="请选择操作类型" options={businessTypeOptions} />
        </Form.Item>

        <Form.Item
          label="请求方式"
          name="requestMethod"
          rules={[
            { required: true, message: '请输入请求方式' },
            { max: 10, message: '请求方式长度不能超过10个字符' },
          ]}
        >
          <Input placeholder="GET / POST / PUT / DELETE" allowClear />
        </Form.Item>

        <Form.Item
          label="请求方法"
          name="method"
          rules={[
            { required: true, message: '请输入请求方法' },
            { max: 200, message: '请求方法长度不能超过200个字符' },
          ]}
        >
          <Input placeholder="请输入请求方法" allowClear />
        </Form.Item>

        <Form.Item
          label="操作人员"
          name="operName"
          rules={[
            { required: true, message: '请输入操作人员' },
            { max: 30, message: '操作人员长度不能超过30个字符' },
          ]}
        >
          <Input placeholder="请输入操作人员" allowClear />
        </Form.Item>

        <Form.Item
          label="操作IP"
          name="operIp"
          rules={[
            { required: true, message: '请输入操作IP' },
            { max: 64, message: '操作IP长度不能超过64个字符' },
          ]}
        >
          <Input placeholder="请输入操作IP" allowClear />
        </Form.Item>

        <Form.Item
          label="操作地点"
          name="operLocation"
          rules={[
            { required: true, message: '请输入操作地点' },
            { max: 100, message: '操作地点长度不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入操作地点" allowClear />
        </Form.Item>

        <Form.Item
          label="请求地址"
          name="operUrl"
          rules={[
            { required: true, message: '请输入请求地址' },
            { max: 255, message: '请求地址长度不能超过255个字符' },
          ]}
        >
          <Input placeholder="请输入请求地址" allowClear />
        </Form.Item>

        <Form.Item label="请求参数" name="operParam">
          <Input.TextArea placeholder="请输入请求参数" allowClear rows={3} maxLength={1000} showCount />
        </Form.Item>

        <Form.Item label="返回参数" name="jsonResult">
          <Input.TextArea placeholder="请输入返回参数" allowClear rows={3} maxLength={1000} showCount />
        </Form.Item>

        <Form.Item label="状态" name="status" rules={[{ required: true, message: '请选择状态' }]}>
          <Select placeholder="请选择状态" options={statusOptions} />
        </Form.Item>

        <Form.Item label="耗时(ms)" name="costTime" rules={[{ required: true, message: '请输入耗时' }]}>
          <InputNumber className="w-full" min={0} precision={0} placeholder="请输入耗时" />
        </Form.Item>
      </Form>
    )
  }
}

export const addOperLogDialog = new AddOperLogDialog()
