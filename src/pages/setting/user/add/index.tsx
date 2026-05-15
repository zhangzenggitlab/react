import React from 'react'
import { Form, Input, Select, TreeSelect, message } from 'antd'
import { useNavigate } from 'react-router-dom'

import { Button, Panel } from '@/components'
import { departmentList, statusOptions, type UserStatusType } from '../define'

type AddUserFormType = {
  name: string
  username: string
  phone: string
  mail: string
  status: UserStatusType
  departmentId: number
}

const initialValues: AddUserFormType = {
  name: '',
  username: '',
  phone: '',
  mail: '',
  status: '1',
  departmentId: 11,
}

export default function AddUser(): React.JSX.Element {
  const [form] = Form.useForm<AddUserFormType>()
  const navigate = useNavigate()

  async function onSubmit(values: AddUserFormType) {
    console.log('add user form values:', values)
    message.success('仅演示 UI，未接入新增接口')
    navigate('/setting/user')
  }

  function onReset() {
    form.setFieldsValue(initialValues)
  }

  function onBack() {
    navigate('/setting/user')
  }

  return (
    <Panel className="flex flex-col gap-4" title="卡片列表">
      <Panel.Item>
        <Form
          form={form}
          initialValues={initialValues}
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 10 }}
          onFinish={onSubmit}
        >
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

          <Form.Item wrapperCol={{ offset: 4 }}>
            <div className="flex items-center gap-3">
              <Button type="primary" htmlType="submit">
                提交
              </Button>
              <Button onClick={onReset}>重置</Button>
              <Button onClick={onBack}>返回</Button>
            </div>
          </Form.Item>
        </Form>
      </Panel.Item>
    </Panel>
  )
}
