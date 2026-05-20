import { FileTextOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '日志管理',
    name: 'log',
    path: '/log',
    icon: <FileTextOutlined />,
    meta: {
      sort: 4,
    },
    children: [
      {
        title: '登录日志',
        name: 'log-login',
        path: '/log/login',
        component: () => import('@/pages/log/login'),
        drawer: [{ name: 'log-login-details' }],
        children: [
          {
            path: '/log/login/details/:id',
            name: 'log-login-details',
            title: '登录日志详情',
            component: () => import('@/pages/log/login/details'),
            meta: {
              hideMenu: true,
            },
          },
        ],
      },
      {
        title: '操作日志',
        name: 'log-operlog',
        path: '/log/operlog',
        component: () => import('@/pages/log/operlog'),
        drawer: [{ name: 'log-operlog-details' }],
        children: [
          {
            path: '/log/operlog/details/:id',
            name: 'log-operlog-details',
            title: '操作日志详情',
            component: () => import('@/pages/log/operlog/details'),
            meta: {
              hideMenu: true,
            },
          },
        ],
      },
    ],
  },
]

export default routes
