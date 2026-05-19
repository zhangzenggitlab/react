import React from 'react'

import { LeftRightLayout } from '@/base/layouts'
import { useLocation } from 'react-router-dom'

export default function Home() {
  const location = useLocation()

  React.useEffect(() => {
    console.log('路由变化了', location.pathname)
  }, [location])

  return (
    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(#f5f5f5, #f5f5f5 28%)' }}>
      <LeftRightLayout />
    </div>
  )
}
