import { ConfigProvider as AntConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

import { lightTheme } from '@/theme/light'
import type { ConfigProviderProps as AntConfigProviderProps } from 'antd'

dayjs.locale('zh-cn')
type ConfigProviderProps = BaseComponent & AntConfigProviderProps

const ConfigProvider = (props: ConfigProviderProps) => {
  return (
    <AntConfigProvider
      locale={zhCN}
      variant="filled"
      theme={lightTheme}
      {...props}
    >
      {props.children}
    </AntConfigProvider>
  )
}

export { ConfigProvider }
