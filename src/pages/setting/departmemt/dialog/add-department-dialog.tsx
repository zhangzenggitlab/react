import React from 'react'
import { Form, Input, InputNumber, TreeSelect, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import {
  getParentDepartmentTreeData,
  initialDepartmentFormValues,
  type DepartmentFormValuesType,
} from '../define'

type DepartmentListResult = Awaited<ReturnType<typeof $.api.getDepartmentList>>
type DepartmentSaveResult = Awaited<ReturnType<typeof $.api.saveDepartment>>

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<DepartmentFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps> & DepartmentListResult

class AddDepartmentDialog extends BaseModal<ModalProps, DepartmentSaveResult, DepartmentListResult> {
  private formRef = React.createRef<FormInstance<DepartmentFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '部门信息',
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

    return $.api.saveDepartment({
      ...values,
      parentId: values.parentId === 0 ? null : values.parentId ?? null,
    })
  }

  async beforeRender(): Promise<DepartmentListResult> {
    return $.api.getDepartmentList({ page: 1, pageSize: 9999 })
  }

  renderComponent(renderProps: RenderProps) {
    const { initialValues, list } = renderProps
    const treeData = getParentDepartmentTreeData(list, { excludeId: initialValues?.id })
    const isEdit = typeof initialValues?.id === 'number'

    return (
      <Form
        ref={this.formRef}
        initialValues={{ ...initialDepartmentFormValues, ...initialValues }}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 18 }}
      >
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <Form.Item label="父级部门" name="parentId">
          <TreeSelect
            placeholder="请选择"
            allowClear
            disabled={isEdit}
            treeData={[{ id: 0, name: '根部门', parentId: null }, ...treeData]}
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

export const addDepartmentDialog = new AddDepartmentDialog()
