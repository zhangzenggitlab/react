import React from 'react'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { Outlet, useLocation } from 'react-router-dom'

import logo from '@/assets/logo.svg'
import BaseMenu from '@/base/menu'
import UserInfo from '@/base/user-info'
import { menuInitialState } from '@/store/menu-store'
import LayoutBreadcrumb from '../../breadcrumb'

/** 左右布局 */
export function LeftRightLayout() {
  const [collapsed, setCollapsed] = React.useState(true)
  const location = useLocation()
  const hideAside = React.useMemo(() => {
    const chain = findRouteChain(menuInitialState.routes, location.pathname)
    return chain.some((route) => route.meta?.hideAside)
  }, [location.pathname])

  return (
    <div className="relative flex h-full">
      {!hideAside && (
        <aside
          className={`flex h-full shrink-0 flex-col border-r border-[rgba(5,5,5,0.06)] transition-all duration-200 ${
            collapsed ? 'w-[64px]' : 'w-64'
          }`}
        >
          <div className="flex h-14 border-b border-[rgba(5,5,5,0.06)] items-center gap-3 px-4">
            <img src={logo} alt="logo" className="size-6" />
            {!collapsed && <strong className="text-base text-gray-800">{title}</strong>}
          </div>

          <BaseMenu className="flex-1 overflow-y-auto" collapsed={collapsed} />

          <div className="shrink-0 border-t border-[rgba(5,5,5,0.06)] p-3">
            <UserInfo collapsed={collapsed} />
          </div>
        </aside>
      )}
      {!hideAside && (
        <button
          aria-label={collapsed ? '展开菜单' : '收起菜单'}
          className={`cursor-pointer absolute top-4 z-10 flex h-6 w-6 items-center justify-center rounded-full shadow-sm border-[rgba(5,5,5,0.12)] bg-white text-[rgba(0,0,0,0.45)] transition-all duration-200 hover:border-[rgba(5,5,5,0.2)] hover:text-[rgba(0,0,0,0.65)] ${
            collapsed ? 'left-[64px] -translate-x-1/2' : 'left-64 -translate-x-1/2'
          }`}
          onClick={() => setCollapsed((value) => !value)}
          type="button"
        >
          {collapsed ? (
            <RightOutlined className="text-[10px] leading-none" />
          ) : (
            <LeftOutlined className="text-[10px] leading-none" />
          )}
        </button>
      )}

      <main className="min-w-0 flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
        <LayoutBreadcrumb />
        <Outlet />
      </main>
    </div>
  )
}

function normalizePath(path: string) {
  if (!path) return '/'
  if (path === '/') return '/'
  return path.replace(/\/+$/, '')
}

function isRouteMatched(routePath: string, currentPath: string) {
  const route = normalizePath(routePath)
  const current = normalizePath(currentPath)
  return current === route || current.startsWith(`${route}/`)
}

function findRouteChain(routes: RouterConfig[], pathname: string): RouterConfig[] {
  for (const route of routes) {
    if (!isRouteMatched(route.path, pathname)) continue

    const childrenChain = route.children?.length ? findRouteChain(route.children, pathname) : []
    if (childrenChain.length) {
      return [route, ...childrenChain]
    }

    return [route]
  }

  return []
}
