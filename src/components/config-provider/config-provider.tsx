import { ConfigProvider as AntConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'

import type { ConfigProviderProps as AntConfigProviderProps } from 'antd'

dayjs.locale('zh-cn')
type ConfigProviderProps = BaseComponent & AntConfigProviderProps

const ConfigProvider = (props: ConfigProviderProps) => {
  return (
    <AntConfigProvider
      locale={zhCN}
      theme={{
        components: {
          Menu: {
            itemSelectedBg: 'rgba(0, 0, 0, 0.04)',
            itemSelectedColor: 'rgba(0, 0, 0, 0.9)',
            itemActiveBg: 'rgba(0, 0, 0, 0.04)',
            itemBg: 'transparent',
          },
        },
      }}
      {...props}
    >
      {props.children}
    </AntConfigProvider>
  )
}

export { ConfigProvider }
