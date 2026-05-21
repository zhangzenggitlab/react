export type SettingsMenuKey = 'basic' | 'security' | 'password'

export type BasicFormValues = {
  email: string
  nickname: string
  profile: string
  country: string
  area: string[]
  address: string
  phonePrefix: string
  phone: string
}

export type SecurityItemType = {
  title: string
  description: string
  action: string
}

export const initialBasicValues: BasicFormValues = {
  email: 'antdesign@alipay.com',
  nickname: 'Serati Ma',
  profile: '',
  country: '中国',
  area: ['330000', '330100', '330106'],
  address: '西湖区工专路 77 号',
  phonePrefix: '0752',
  phone: '268888888',
}

export const countryOptions = [
  { label: '中国', value: '中国' },
  { label: '美国', value: '美国' },
  { label: '日本', value: '日本' },
]

export const securityItems: SecurityItemType[] = [
  {
    title: '账户密码',
    description: '当前密码强度：强',
    action: '修改',
  },
  {
    title: '密保手机',
    description: '已绑定手机：138****8293',
    action: '修改',
  },
  {
    title: '密保问题',
    description: '未设置密保问题，密保问题可有效保护账户安全',
    action: '设置',
  },
  {
    title: '备用邮箱',
    description: '已绑定邮箱：ant***sign.com',
    action: '修改',
  },
  {
    title: 'MFA 设备',
    description: '未绑定 MFA 设备，绑定后，可以进行二次确认',
    action: '绑定',
  },
]

export const settingsMenuItems: { key: SettingsMenuKey; label: string }[] = [
  { key: 'basic', label: '基本设置' },
  { key: 'security', label: '安全设置' },
  { key: 'password', label: '修改密码' },
]

export const settingsMenuTitleMap: Record<SettingsMenuKey, string> = {
  basic: '基本设置',
  security: '安全设置',
  password: '修改密码',
}
