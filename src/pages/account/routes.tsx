import { UserOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '个人页',
    name: 'account',
    path: '/account',
    icon: <UserOutlined />,
    meta: {
      sort: 2,
    },
    children: [
      {
        title: '个人中心',
        name: 'account-center',
        path: '/account/center',
        component: () => import('@/pages/account/center'),
      },
      {
        title: '个人设置',
        name: 'account-settings',
        path: '/account/settings',
        component: () => import('@/pages/account/settings'),
      },
    ],
  },
]

export default routes
