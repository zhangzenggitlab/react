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
      {
        title: '新增用户',
        path: '/setting/user/add',
        component: import('@/pages/setting/user/add'),
        meta: {
          hideAside: true,
        },
      },
      {
        title: '编辑用户',
        path: '/setting/user/edit/:id',
        component: import('@/pages/setting/user/add'),
        meta: {
          hideAside: true,
        },
      },
    ],
    icon: <SettingOutlined />,
  },
]

export default routes
