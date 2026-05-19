import React from 'react'
import { Form, Input, Select, TreeSelect, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import { getParentMenuTreeData, menuStatusOptions, menuTypeOptions, type MenuFormValuesType } from '../define'

type MenuListResult = Awaited<ReturnType<typeof $.api.getMenuList>>
type MenuSaveResult = Awaited<ReturnType<typeof $.api.saveMenu>>

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<MenuFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps> & MenuListResult

class AddMenuDialog extends BaseModal<ModalProps, MenuSaveResult, MenuListResult> {
  private formRef = React.createRef<FormInstance<MenuFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '菜单信息',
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

    return $.api.saveMenu(values)
  }

  async beforeRender(): Promise<MenuListResult> {
    return $.api.getMenuList({ page: 1, pageSize: 9999 })
  }

  renderComponent(renderProps: RenderProps) {
    const { initialValues, list } = renderProps
    const treeData = getParentMenuTreeData(list, { excludeId: initialValues?.id })

    return (
      <Form ref={this.formRef} initialValues={initialValues} labelCol={{ span: 5 }} wrapperCol={{ span: 18 }}>
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <Form.Item label="父级菜单" name="parentId">
          <TreeSelect
            placeholder="请选择"
            allowClear
            treeData={[{ id: 0, name: '根菜单', parentId: null }, ...treeData]}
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

export const addMenuDialog = new AddMenuDialog()
