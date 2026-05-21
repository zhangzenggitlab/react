import { UploadOutlined } from '@ant-design/icons'
import { Avatar, Form, Input, List, Menu, Select, Space } from 'antd'
import { useState } from 'react'

import Logo from '@/assets/logo.svg'
import { AreaCity, Button, Panel } from '@/components'

import {
  countryOptions,
  initialBasicValues,
  securityItems,
  settingsMenuItems,
  settingsMenuTitleMap,
  type BasicFormValues,
  type SettingsMenuKey,
} from './define'

function BasicSettings(): React.JSX.Element {
  const [form] = Form.useForm<BasicFormValues>()

  return (
    <div className="w-full flex gap-12">
      <Form
        className="p-4"
        form={form}
        layout="vertical"
        initialValues={initialBasicValues}
        onFinish={(values) => {
          console.log('更新基本信息:', values)
        }}
      >
        <Form.Item label="邮箱" name="email" rules={[{ required: true, message: '请输入邮箱' }]}>
          <Input allowClear placeholder="请输入" />
        </Form.Item>
        <Form.Item label="昵称" name="nickname" rules={[{ required: true, message: '请输入昵称' }]}>
          <Input allowClear placeholder="请输入" />
        </Form.Item>
        <Form.Item label="个人简介" name="profile">
          <Input.TextArea rows={4} placeholder="个人简介" allowClear />
        </Form.Item>
        <Form.Item label="国家/地区" name="country">
          <Select options={countryOptions} allowClear />
        </Form.Item>
        <Form.Item label="所在省市" name="area">
          <AreaCity placeholder="请选择省市区" allowClear />
        </Form.Item>
        <Form.Item label="街道地址" name="address">
          <Input allowClear />
        </Form.Item>
        <Form.Item label="联系电话">
          <Space.Compact style={{ width: '100%' }} className="flex gap-4">
            <Form.Item name="phonePrefix" noStyle>
              <Input style={{ width: '28%' }} placeholder="区号" allowClear />
            </Form.Item>
            <Form.Item name="phone" noStyle>
              <Input style={{ width: '72%' }} placeholder="电话号码" allowClear />
            </Form.Item>
          </Space.Compact>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            更新基本信息
          </Button>
        </Form.Item>
      </Form>
      <div>
        <div className="mb-4 font-medium">头像</div>
        <div className="flex flex-col items-start gap-4">
          <Avatar size={144} src={Logo} />
          <Button icon={<UploadOutlined />}>更换头像</Button>
        </div>
      </div>
    </div>
  )
}

function SecuritySettings(): React.JSX.Element {
  return (
    <List
      itemLayout="horizontal"
      dataSource={securityItems}
      renderItem={(item) => (
        <List.Item
          actions={[
            <Button key="action" type="link">
              {item.action}
            </Button>,
          ]}
        >
          <List.Item.Meta title={item.title} description={item.description} />
        </List.Item>
      )}
    />
  )
}

type ChangePasswordFormValues = {
  oldPassword: string
  newPassword: string
  confirmNewPassword: string
}

function PasswordSettings(): React.JSX.Element {
  const [form] = Form.useForm<ChangePasswordFormValues>()

  return (
    <Form
      className="max-w-[420px] p-4"
      form={form}
      layout="vertical"
      onFinish={(values) => {
        console.log('修改密码:', values)
      }}
    >
      <Form.Item
        label="旧密码"
        name="oldPassword"
        rules={[{ required: true, message: '请输入旧密码' }]}
      >
        <Input.Password placeholder="请输入旧密码" />
      </Form.Item>
      <Form.Item
        label="新密码"
        name="newPassword"
        rules={[{ required: true, message: '请输入新密码' }]}
      >
        <Input.Password placeholder="请输入新密码" />
      </Form.Item>
      <Form.Item
        label="再次输入新密码"
        name="confirmNewPassword"
        dependencies={['newPassword']}
        rules={[
          { required: true, message: '请再次输入新密码' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('newPassword') === value) {
                return Promise.resolve()
              }
              return Promise.reject(new Error('两次输入的新密码不一致'))
            },
          }),
        ]}
      >
        <Input.Password placeholder="请再次输入新密码" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          更新密码
        </Button>
      </Form.Item>
    </Form>
  )
}

export default function AccountSettings(): React.JSX.Element {
  const [activeKey, setActiveKey] = useState<SettingsMenuKey>('basic')

  return (
    <Panel>
      <div className="flex flex-col md:flex-row">
        <div className="w-full shrink-0 border-b border-[#f0f0f0] bg-[#fafafa] md:w-[224px] md:border-r md:border-b-0">
          <Menu
            mode="inline"
            selectedKeys={[activeKey]}
            items={settingsMenuItems}
            onClick={({ key }) => setActiveKey(key as SettingsMenuKey)}
          />
        </div>
        <Panel.Item title={settingsMenuTitleMap[activeKey]} className="w-full">
          {activeKey === 'basic' ? (
            <BasicSettings />
          ) : activeKey === 'security' ? (
            <SecuritySettings />
          ) : (
            <PasswordSettings />
          )}
        </Panel.Item>
      </div>
    </Panel>
  )
}
