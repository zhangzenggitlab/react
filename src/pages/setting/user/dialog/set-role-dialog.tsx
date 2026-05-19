import React from 'react'
import { Form, TreeSelect, type FormInstance } from 'antd'

import { BaseModal } from '@/components'

type ModalProps = {
  id?: string | number
  roles: number[]
}

type FormValues = {
  roles: number[]
}

class SetRoleMenuModal extends BaseModal<ModalProps, void> {
  private formRef = React.createRef<FormInstance<FormValues>>()

  options = {
    title: '菜单权限',
    onOk: this.submit.bind(this),
  }

  async submit(): Promise<string[]> {
    await this.formRef.current?.validateFields()

    return new Promise((resolve) => {
      resolve(['admin'])
    })
  }

  render(renderProps: ModalProps) {
    const { roles } = renderProps

    return (
      <Form ref={this.formRef} initialValues={{ roles: roles ?? [] }}>
        <Form.Item name="roles" label="角色" rules={[{ required: true }]}>
          <TreeSelect
            treeData={[
              {
                id: 1,
                name: '管理员',
                description: '管理员',
                permissions: ['*'],
              },
              {
                id: 2,
                name: '普通用户',
                description: '普通用户',
                permissions: ['read'],
              },
            ]}
            fieldNames={{ value: 'id', label: 'name' }}
            multiple
          />
        </Form.Item>
      </Form>
    )
  }
}

export const setRoleDialog = new SetRoleMenuModal()
