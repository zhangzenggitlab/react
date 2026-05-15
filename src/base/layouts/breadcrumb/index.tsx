import { HomeOutlined } from '@ant-design/icons'
import { Breadcrumb } from 'antd'
import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { menuInitialState } from '@/store/menu-store'

export default function LayoutBreadcrumb() {
  const location = useLocation()
  const items = useMemo(() => buildBreadcrumbItems(menuInitialState.routes, location.pathname), [location.pathname])

  if (!items.length) return null

  return (
    <Breadcrumb items={items} />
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

function buildBreadcrumbItems(routes: RouterConfig[], pathname: string) {
  const chain = findRouteChain(routes, pathname)
  if (!chain.length) return []

  // hideBreadcrumb 优先用于控制当前页面是否展示整条面包屑
  if (chain.some((route) => route.meta?.hideBreadcrumb)) return []

  // 兼容旧配置：meta.breadcrumb = false 时跳过该节点
  const visibleChain = chain.filter((route) => (route.meta as { breadcrumb?: boolean } | undefined)?.breadcrumb !== false)
  if (!visibleChain.length) return []

  return [
    {
      title: (
        <Link to="/dashboard">
          <HomeOutlined />
        </Link>
      ),
    },
    ...visibleChain.map((route, index) => {
      const isLast = index === visibleChain.length - 1
      return {
        title: isLast ? route.title : <Link to={route.path}>{route.title}</Link>,
      }
    }),
  ]
}
