import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/**
 * 处理路由守卫相关
 * @param props           ·
 * @returns
 */
export function RouterGuard(props: { children: React.ReactNode }) {
  const { children } = props

  const location = useLocation()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (location.pathname === '/') {
      navigate('/dashboard')
    }

    console.log(location.pathname)
  }, [location, navigate])

  return <>{children}</>
}
