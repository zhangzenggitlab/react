import { Breadcrumb, Menu } from 'antd'
import type { MenuProps } from 'antd'
import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  DashboardOutlined,
  HomeOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
} from '@ant-design/icons'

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
  const [collapsed, setCollapsed] = useState(false)

  function handleMenuClick({ key }: { key: string }) {
    if (key.startsWith('/')) {
      navigate(key)
    }
  }

  return (
    <div className="relative flex h-full">
      <aside
        className={`flex h-full shrink-0 flex-col border-r border-[rgba(5,5,5,0.06)] transition-all duration-200 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex h-14 border-b border-[rgba(5,5,5,0.06)] items-center gap-3 px-4">
          <img src={logo} alt="logo" className="size-6" />
          {!collapsed && <strong className="text-base text-gray-800">Ant Design Pro</strong>}
        </div>

        <Menu
          className="flex-1 "
          inlineCollapsed={collapsed}
          items={menuItems}
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={handleMenuClick}
        />
      </aside>
      <button
        aria-label={collapsed ? '展开菜单' : '收起菜单'}
        className={`absolute top-4 z-10 flex h-8 w-8 items-center justify-center rounded border border-[rgba(5,5,5,0.06)] bg-white text-[rgba(0,0,0,0.65)] shadow-sm transition-all duration-200 hover:text-[#1677ff] ${
          collapsed ? 'left-20 -translate-x-1/2' : 'left-64 -translate-x-1/2'
        }`}
        onClick={() => setCollapsed((value) => !value)}
        type="button"
      >
        {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      </button>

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
