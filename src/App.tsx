import './App.css'
import { ConfigProvider } from './components/config-provider/config-provider'
import { ErrorBoundary } from '@/base/error-boundary'

import { RouterProvider } from 'react-router'
import { router } from './router'

function App() {
  return (
    <ConfigProvider>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </ConfigProvider>
  )
}

export default App
