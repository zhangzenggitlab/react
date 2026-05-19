import React from 'react'
import { Form, Input, InputNumber, TreeSelect, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import { getParentRoleTreeData, initialRoleFormValues, type RoleFormValuesType } from '../define'

type RoleListResult = Awaited<ReturnType<typeof $.api.getRoleList>>
type RoleSaveResult = Awaited<ReturnType<typeof $.api.saveRole>>

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<RoleFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps> & RoleListResult

class AddRoleDialog extends BaseModal<ModalProps, RoleSaveResult, RoleListResult> {
  private formRef = React.createRef<FormInstance<RoleFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '角色信息',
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

    return $.api.saveRole({
      ...values,
      parentId: values.parentId === 0 ? null : values.parentId ?? null,
    })
  }

  async beforeRender(): Promise<RoleListResult> {
    return $.api.getRoleList({ page: 1, pageSize: 9999 })
  }

  renderComponent(renderProps: RenderProps) {
    const { initialValues, list } = renderProps
    const treeData = getParentRoleTreeData(list, { excludeId: initialValues?.id })
    const isEdit = typeof initialValues?.id === 'number'

    return (
      <Form
        ref={this.formRef}
        initialValues={{ ...initialRoleFormValues, ...initialValues }}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 18 }}
      >
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <Form.Item label="父级角色" name="parentId">
          <TreeSelect
            placeholder="请选择"
            allowClear
            disabled={isEdit}
            treeData={[{ id: 0, name: '根角色', parentId: null }, ...treeData]}
            treeDataSimpleMode={{ id: 'id', pId: 'parentId', rootPId: null as unknown as number }}
            fieldNames={{ label: 'name', value: 'id' }}
            treeDefaultExpandAll
          />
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

        <Form.Item label="排序" name="sort" rules={[{ required: true, message: '请输入排序' }]}>
          <InputNumber className="w-full" placeholder="请输入" min={0} />
        </Form.Item>

        <Form.Item label="备注" name="remark">
          <Input.TextArea placeholder="请输入" allowClear rows={3} maxLength={200} showCount />
        </Form.Item>
      </Form>
    )
  }
}

export const addRoleDialog = new AddRoleDialog()
