import { LogoutOutlined, SettingOutlined, SkinOutlined } from '@ant-design/icons'
import { Avatar, Dropdown, type MenuProps } from 'antd'
import { useNavigate } from 'react-router-dom'

import Logo from '@/assets/logo.svg'

type UserInfoProps = BaseComponent & {
  collapsed?: boolean
}

export default function UserInfo({ className, collapsed = false }: UserInfoProps) {
  const navigate = useNavigate()

  const menuItems: MenuProps['items'] = [
    {
      key: 'settings',
      label: '个人设置',
      icon: <SettingOutlined />,
    },
    {
      key: 'theme',
      label: '主题设置',
      icon: <SkinOutlined />,
    },
    { type: 'divider' },
    {
      key: 'logout',
      label: '退出登录',
      icon: <LogoutOutlined />,
    },
  ]

  const onMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') {
      sessionStorage.removeItem('token')
      navigate('/login')
    }
  }

  return (
    <Dropdown menu={{ items: menuItems, onClick: onMenuClick }} placement="top" trigger={['hover']}>
      <button
        className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent p-1 transition-colors hover:bg-[rgba(0,0,0,0.04)] ${
          collapsed ? 'justify-center' : ''
        } ${className ?? ''}`}
        type="button"
        onClick={(e) => e.preventDefault()}
      >
        <Avatar size={22} src={Logo} />
        {!collapsed && <span className="truncate text-sm text-[rgba(0,0,0,0.88)]">管理员</span>}
      </button>
    </Dropdown>
  )
}
