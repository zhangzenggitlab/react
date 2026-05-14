import { Breadcrumb, Menu } from 'antd'
import type { MenuProps } from 'antd'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { HomeOutlined, DashboardOutlined, SettingOutlined } from '@ant-design/icons'

import logo from '@/assets/logo.svg'

const menuItems: MenuProps['items'] = [
  {
    key: '/home',
    label: '欢迎',
    icon: <HomeOutlined />,
  },
  {
    key: 'manage',
    label: '管理页',
    icon: <SettingOutlined />,
    children: [
      {
        key: '/home/manage',
        label: '管理页',
      },
    ],
  },
  {
    key: '/home/dashboard',
    label: 'Dashboard',
    icon: <DashboardOutlined />,
  },
]

/** 左右布局 */
export function LeftRightLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  function handleMenuClick({ key }: { key: string }) {
    if (key.startsWith('/')) {
      navigate(key)
    }
  }

  return (
    <div className="flex h-full">
      <aside className="flex h-full w-64 shrink-0 flex-col border-r border-[rgba(5,5,5,0.06)]">
        <div className="flex h-14 border-b border-[rgba(5,5,5,0.06)] items-center gap-3 px-4">
          <img src={logo} alt="logo" className="size-6" />
          <strong className="text-base text-gray-800">{title}</strong>
        </div>

        <Menu
          className="flex-1 "
          items={menuItems}
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={handleMenuClick}
        />
      </aside>

      <main className="min-w-0 flex-1 p-6">
        <Breadcrumb
          items={[
            {
              title: '表单页',
            },
            {
              title: '基础表单',
            },
          ]}
        />
        <Outlet />
      </main>
    </div>
  )
}
