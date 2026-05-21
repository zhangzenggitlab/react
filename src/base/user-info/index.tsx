import { LogoutOutlined, SettingOutlined, SkinOutlined } from '@ant-design/icons'
import { Avatar, Dropdown, type MenuProps } from 'antd'
import { useNavigate } from 'react-router-dom'

import Logo from '@/assets/logo.svg'

type UserInfoProps = BaseComponent & {
  collapsed?: boolean
}

export default function UserInfo({ className, collapsed = false }: UserInfoProps) {
  const navigate = useNavigate()
  const hoverBg = 'var(--layout-user-hover-bg, rgba(0,0,0,0.04))'
  const nameColor = 'var(--layout-user-text-color, rgba(0,0,0,0.88))'
  const dropdownItemColor = 'rgba(0, 0, 0, 0.88)'

  const menuItems: MenuProps['items'] = [
    {
      key: 'settings',
      label: <span style={{ color: dropdownItemColor }}>个人设置</span>,
      icon: <SettingOutlined style={{ color: dropdownItemColor }} />,
    },
    {
      key: 'theme',
      label: <span style={{ color: dropdownItemColor }}>主题设置</span>,
      icon: <SkinOutlined style={{ color: dropdownItemColor }} />,
    },
    { type: 'divider' },
    {
      key: 'logout',
      label: <span style={{ color: dropdownItemColor }}>退出登录</span>,
      icon: <LogoutOutlined style={{ color: dropdownItemColor }} />,
    },
  ]

  const onMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'settings') {
      navigate('/account/settings')
      return
    }

    if (key === 'logout') {
      localStorage.removeItem('token')
      navigate('/login')
    }
  }

  return (
    <Dropdown
      menu={{ items: menuItems, onClick: onMenuClick, style: { background: '#fff' } }}
      placement="top"
      trigger={['hover']}
    >
      <button
        className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent p-1 transition-colors hover:bg-(--user-info-hover-bg) ${
          collapsed ? 'justify-center' : ''
        } ${className ?? ''}`}
        style={{ ['--user-info-hover-bg' as string]: hoverBg }}
        type="button"
        onClick={(e) => e.preventDefault()}
      >
        <Avatar size={22} src={Logo} />
        {!collapsed && (
          <span className="truncate text-sm" style={{ color: nameColor }}>
            管理员
          </span>
        )}
      </button>
    </Dropdown>
  )
}
