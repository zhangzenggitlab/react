import React from 'react'
import { Form, TreeSelect, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import { buildMenuTreeData } from '../define'

type MenuListResult = Awaited<ReturnType<typeof $.api.getMenuList>>
type SaveRoleMenusResult = Awaited<ReturnType<typeof $.api.saveRoleMenus>>

type ModalProps = BaseModalCreateOptions & {
  id: number
}

type FormValuesType = {
  menuIds: number[]
}

type BeforeRenderResult = MenuListResult & { menuIds: number[] }

type RenderProps = BaseModalRenderProps<ModalProps> & BeforeRenderResult

class SetRoleMenuDialog extends BaseModal<ModalProps, SaveRoleMenusResult, BeforeRenderResult> {
  private formRef = React.createRef<FormInstance<FormValuesType>>()

  options: BaseModelOptionsType = {
    title: '菜单权限',
    width: 520,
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

    const { id } = this.renderProps
    return $.api.saveRoleMenus({ id, menuIds: values.menuIds })
  }

  async beforeRender(options?: ModalProps): Promise<BeforeRenderResult> {
    const id = options?.id
    if (typeof id !== 'number') {
      return Promise.reject(new Error('角色 id 不能为空'))
    }

    const [menuRes, menuIds] = await Promise.all([
      $.api.getMenuList({ page: 1, pageSize: 9999 }),
      $.api.getRoleMenuIds({ id }),
    ])

    return {
      ...menuRes,
      menuIds,
    }
  }

  renderComponent(renderProps: RenderProps) {
    const { list, menuIds } = renderProps
    const treeData = buildMenuTreeData(list)

    return (
      <Form ref={this.formRef} initialValues={{ menuIds: menuIds ?? [] }} labelCol={{ span: 5 }} wrapperCol={{ span: 18 }}>
        <Form.Item name="menuIds" label="菜单" rules={[{ required: true, message: '请选择菜单权限' }]}>
          <TreeSelect
            placeholder="请选择"
            allowClear
            multiple
            treeCheckable
            showCheckedStrategy={TreeSelect.SHOW_ALL}
            treeData={treeData}
            treeDataSimpleMode={{ id: 'id', pId: 'parentId', rootPId: null as unknown as number }}
            fieldNames={{ label: 'name', value: 'id' }}
            treeDefaultExpandAll
          />
        </Form.Item>
      </Form>
    )
  }
}

export const setRoleMenuDialog = new SetRoleMenuDialog()
