import { SettingOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '设置',
    path: '/setting/user',
    children: [
      {
        title: '用户管理',
        path: '/setting/user',
        component: import('@/pages/setting/user'),
      },
    ],
    icon: <SettingOutlined />,
  },
]

export default routes
