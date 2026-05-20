import { LeftRightLayout } from '@/base/layouts'
import { RouterGuard } from '@/router'

export default function Home() {
  return (
    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(#f5f5f5, #f5f5f5 28%)' }}>
      <RouterGuard>
        <LeftRightLayout />
      </RouterGuard>
    </div>
  )
}
