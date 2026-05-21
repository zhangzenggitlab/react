import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { findRouteByPath, getRouteConfigs } from '@/common/utils/route-config'

const appRoutes = getRouteConfigs()

/**
 * 处理路由守卫相关
 */
export function RouterGuard(props: { children: React.ReactNode }) {
  const { children } = props

  const location = useLocation()
  const navigate = useNavigate()

  React.useEffect(() => {
    const { pathname } = location
    const token = localStorage.getItem('token')

    if (!token) {
      navigate('/login', { replace: true })
      return
    }

    if (pathname === '/') {
      navigate('/welcome', { replace: true })
      return
    }

    const route = findRouteByPath(appRoutes, pathname)
    if (!route) return

    document.title = route.title || TITLE

    // 权限示例：有 permissions 时再接入 hasPermission
    // const permissions = route.meta?.permissions
    // if (permissions && !hasPermission(permissions)) {
    //   navigate('/403', { replace: true })
    // }
  }, [location, navigate])

  return <>{children}</>
}
