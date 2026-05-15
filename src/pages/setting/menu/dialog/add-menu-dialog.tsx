import React from 'react'
import { Form, Input, Select, type FormInstance } from 'antd'

import { BaseModal } from '@/components'
import { initialMenuFormValues, menuStatusOptions, menuTypeOptions, type MenuFormValuesType } from '../define'

type ModalProps = {
  form?: Partial<MenuFormValuesType>
}

export class AddMenuDialog extends BaseModal<ModalProps> {
  private formRef = React.createRef<FormInstance<MenuFormValuesType>>()

  static async open(props?: ModalProps): Promise<unknown> {
    if (!AddMenuDialog.modal) {
      AddMenuDialog.modal = new AddMenuDialog()
    }

    return AddMenuDialog.modal.create(props)
  }

  options = {
    title: '菜单信息',
    onOk: this.submit.bind(this),
  }

  async submit() {
    const values = await this.formRef.current?.validateFields()
    if (!values) {
      return Promise.reject(new Error('表单数据获取失败'))
    }

    return $.api.saveMenu(values)
  }

  render() {
    const initialValues: MenuFormValuesType = {
      ...initialMenuFormValues,
      ...this.props?.form,
    }

    return (
      <Form ref={this.formRef} initialValues={initialValues} labelCol={{ span: 5 }} wrapperCol={{ span: 18 }}>
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <Form.Item name="parentId" hidden>
          <Input />
        </Form.Item>

        <Form.Item
          label="名称"
          name="name"
          rules={[
            { required: true, message: '请输入名称' },
            { max: 30, message: '名称长度不能超过30个字符' },
          ]}
        >
          <Input placeholder="请输入" allowClear />
        </Form.Item>

        <Form.Item
          label="权限码"
          name="permission"
          rules={[
            { required: true, message: '请输入权限码' },
            { max: 100, message: '权限码长度不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入" allowClear />
        </Form.Item>

        <Form.Item label="类型" name="type" rules={[{ required: true, message: '请选择类型' }]}>
          <Select placeholder="请选择" options={menuTypeOptions} />
        </Form.Item>

        <Form.Item label="状态" name="status" rules={[{ required: true, message: '请选择状态' }]}>
          <Select placeholder="请选择" options={menuStatusOptions} />
        </Form.Item>
      </Form>
    )
  }
}
