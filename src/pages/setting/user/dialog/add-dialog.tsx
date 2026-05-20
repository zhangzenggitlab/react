import React from 'react'
import { Form, Input, Select, TreeSelect, type FormInstance } from 'antd'

import { BaseModal, type BaseModelOptionsType } from '@/components/modal/base-modal'
import { departmentList, statusOptions, type UserStatusType } from '../define'

type ModalProps = {
  id?: string | number
  initialValues?: FormValues
}

type FormValues = {
  name: string
  username: string
  phone: string
  mail: string
  status: UserStatusType
  departmentId: number
}

class AddDialog extends BaseModal<ModalProps, FormValues, unknown> {
  options: BaseModelOptionsType = {
    title: '新增用户',
    width: 500,
    onOk: this.submit.bind(this),
  }

  constructor() {
    super({})
  }

  private formRef = React.createRef<FormInstance<FormValues>>()

  async submit() {
    return this.formRef.current?.validateFields()
  }

  async beforeRender() {}

  renderComponent(renderProps: ModalProps) {
    const { initialValues } = renderProps

    return (
      <Form ref={this.formRef} initialValues={initialValues} labelCol={{ span: 4 }} wrapperCol={{ span: 18 }}>
        <Form.Item
          label="姓名"
          name="name"
          rules={[
            { required: true, message: '请输入姓名' },
            { max: 20, message: '姓名长度不能超过20个字符' },
          ]}
        >
          <Input placeholder="请输入姓名" allowClear />
        </Form.Item>

        <Form.Item
          label="账号"
          name="username"
          rules={[
            { required: true, message: '请输入账号' },
            { min: 4, max: 20, message: '账号长度为4-20个字符' },
            { pattern: /^[a-zA-Z0-9_]+$/, message: '账号仅支持字母、数字和下划线' },
          ]}
        >
          <Input placeholder="请输入账号" allowClear />
        </Form.Item>

        <Form.Item
          label="手机号"
          name="phone"
          rules={[
            { required: true, message: '请输入手机号' },
            { pattern: /^1\d{10}$/, message: '请输入正确的手机号' },
          ]}
        >
          <Input placeholder="请输入手机号" allowClear maxLength={11} />
        </Form.Item>

        <Form.Item
          label="邮箱"
          name="mail"
          rules={[
            { required: true, message: '请输入邮箱' },
            { type: 'email', message: '请输入正确的邮箱地址' },
          ]}
        >
          <Input placeholder="请输入邮箱" allowClear />
        </Form.Item>

        <Form.Item label="状态" name="status" rules={[{ required: true, message: '请选择状态' }]}>
          <Select placeholder="请选择状态" options={statusOptions} />
        </Form.Item>

        <Form.Item label="公司/部门" name="departmentId" rules={[{ required: true, message: '请选择公司/部门' }]}>
          <TreeSelect
            placeholder="请选择公司/部门"
            treeData={departmentList}
            fieldNames={{ label: 'name', value: 'id' }}
            treeDefaultExpandAll
          />
        </Form.Item>
      </Form>
    )
  }
}

export const addDialog = new AddDialog()
