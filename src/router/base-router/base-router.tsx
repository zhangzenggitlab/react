import { BrowserRouter } from 'react-router-dom'

import { ConfigProvider } from '../../components'

export const BaseRouter = ({ children }: BaseComponent) => {
  return (
    <BrowserRouter>
      <ConfigProvider>{children}</ConfigProvider>
    </BrowserRouter>
  )
}
