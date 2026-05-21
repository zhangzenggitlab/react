import { HomeOutlined } from '@ant-design/icons'
import { Breadcrumb } from 'antd'
import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { findRouteChain } from '@/common/utils/route-config'
import { menuInitialState } from '@/store/menu-store'

export default function LayoutBreadcrumb() {
  const location = useLocation()
  const items = useMemo(() => buildBreadcrumbItems(menuInitialState.routes, location.pathname), [location.pathname])

  if (!items.length) return null

  return <Breadcrumb items={items} />
}

function buildBreadcrumbItems(routes: RouterConfig[], pathname: string) {
  const chain = findRouteChain(routes, pathname)
  if (!chain.length) return []

  // hideBreadcrumb 优先用于控制当前页面是否展示整条面包屑
  if (chain.some((route) => route.meta?.hideBreadcrumb)) return []

  // 兼容旧配置：meta.breadcrumb = false 时跳过该节点
  const visibleChain = chain.filter(
    (route) => (route.meta as { breadcrumb?: boolean } | undefined)?.breadcrumb !== false
  )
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
      const targetPath = getBreadcrumbTargetPath(route)
      return {
        title: isLast ? route.title : <Link to={targetPath}>{route.title}</Link>,
      }
    }),
  ]
}

function getBreadcrumbTargetPath(route: RouterConfig): string {
  // 面包屑点击父级时，优先跳转到其第一个可见子菜单
  const firstVisibleChild = [...(route.children ?? [])]
    .filter((child) => !child.meta?.hideMenu)
    .sort((a, b) => (a.meta?.sort ?? Infinity) - (b.meta?.sort ?? Infinity))[0]

  if (!firstVisibleChild) return route.path

  return getBreadcrumbTargetPath(firstVisibleChild)
}
