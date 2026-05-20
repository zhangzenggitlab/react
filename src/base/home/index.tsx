import React from 'react'

import { LeftRightLayout } from '@/base/layouts'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (location.pathname === '/') {
      navigate('/dashboard')
    }
  }, [location, navigate])

  return (
    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(#f5f5f5, #f5f5f5 28%)' }}>
      <LeftRightLayout />
    </div>
  )
}
