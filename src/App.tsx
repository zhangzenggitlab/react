import './App.css'
import { ConfigProvider } from './components/config-provider/config-provider'

import { RouterProvider } from 'react-router'
import { router } from './router'

function App() {
  return (
    <ConfigProvider>
      <RouterProvider router={router} />
    </ConfigProvider>
  )
}

export default App
