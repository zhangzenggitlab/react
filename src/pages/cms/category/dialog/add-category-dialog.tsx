import React from 'react'
import { Form, Input, InputNumber, Select, TreeSelect, type FormInstance } from 'antd'

import {
  BaseModal,
  type BaseModalCreateOptions,
  type BaseModalRenderProps,
  type BaseModelOptionsType,
} from '@/components/modal/base-modal'
import { type CategoryItem } from '@/common/api/category'
import {
  categoryStatusOptions,
  getParentCategoryTreeData,
  initialCategoryFormValues,
  type CategoryFormValuesType,
} from '../define'

type CategoryListResult = Awaited<ReturnType<typeof $.api.getCategoryList>>
type CategorySaveResult = Awaited<ReturnType<typeof $.api.saveCategory>>

type ModalProps = BaseModalCreateOptions & {
  initialValues?: Partial<CategoryFormValuesType>
}

type RenderProps = BaseModalRenderProps<ModalProps> & {
  list: CategoryItem[]
}

class AddCategoryDialog extends BaseModal<ModalProps, CategorySaveResult, CategoryListResult> {
  private formRef = React.createRef<FormInstance<CategoryFormValuesType>>()

  options: BaseModelOptionsType = {
    title: '栏目信息',
    width: 680,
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

    return $.api.saveCategory(values)
  }

  async beforeRender(): Promise<CategoryListResult> {
    return $.api.getCategoryList()
  }

  renderComponent(renderProps: RenderProps) {
    const { initialValues, list } = renderProps
    const treeData = getParentCategoryTreeData(list, { excludeId: initialValues?.id })

    return (
      <Form
        ref={this.formRef}
        initialValues={{ ...initialCategoryFormValues, ...initialValues }}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 18 }}
      >
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        <Form.Item label="父级栏目" name="parentId">
          <TreeSelect
            placeholder="请选择父级栏目"
            allowClear
            treeData={[{ id: 0, name: '顶级栏目', parentId: null }, ...treeData]}
            treeDataSimpleMode={{ id: 'id', pId: 'parentId', rootPId: null as unknown as number }}
            fieldNames={{ label: 'name', value: 'id' }}
            treeDefaultExpandAll
          />
        </Form.Item>

        <Form.Item
          label="栏目名称"
          name="name"
          rules={[
            { required: true, message: '请输入栏目名称' },
            { max: 50, message: '栏目名称长度不能超过50个字符' },
          ]}
        >
          <Input placeholder="请输入栏目名称" allowClear />
        </Form.Item>

        <Form.Item
          label="栏目编码"
          name="code"
          rules={[
            { required: true, message: '请输入栏目编码' },
            { max: 100, message: '栏目编码长度不能超过100个字符' },
          ]}
        >
          <Input placeholder="请输入唯一 code" allowClear />
        </Form.Item>

        <Form.Item
          label="栏目权限"
          name="permission"
          rules={[{ max: 100, message: '权限标识长度不能超过100个字符' }]}
        >
          <Input placeholder="请输入权限标识，如 cms:category:list" allowClear />
        </Form.Item>

        <Form.Item
          label="栏目模板"
          name="template"
          rules={[{ max: 100, message: '模板标识长度不能超过100个字符' }]}
        >
          <Input placeholder="请输入模板标识，如 article-list" allowClear />
        </Form.Item>

        <Form.Item label="栏目图标" name="icon" rules={[{ max: 50, message: '图标长度不能超过50个字符' }]}>
          <Input placeholder="请输入 icon 名称，如 ReadOutlined" allowClear />
        </Form.Item>

        <Form.Item label="栏目封面" name="image" rules={[{ max: 255, message: '封面长度不能超过255个字符' }]}>
          <Input placeholder="请输入 image 地址或文件名" allowClear />
        </Form.Item>

        <Form.Item label="栏目描述" name="description" rules={[{ max: 200, message: '描述长度不能超过200个字符' }]}>
          <Input.TextArea placeholder="请输入栏目描述" rows={3} allowClear maxLength={200} showCount />
        </Form.Item>

        <Form.Item label="SEO配置" name="seo" rules={[{ max: 200, message: 'SEO长度不能超过200个字符' }]}>
          <Input.TextArea placeholder="请输入 SEO 关键词（逗号分隔）" rows={2} allowClear maxLength={200} showCount />
        </Form.Item>

        <Form.Item label="排序值" name="sort" rules={[{ required: true, message: '请输入排序值' }]}>
          <InputNumber placeholder="请输入排序值" min={0} precision={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item label="状态" name="enable" rules={[{ required: true, message: '请选择状态' }]}>
          <Select placeholder="请选择状态" options={categoryStatusOptions} />
        </Form.Item>
      </Form>
    )
  }
}

export const addCategoryDialog = new AddCategoryDialog()
