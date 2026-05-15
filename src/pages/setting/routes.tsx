import { SettingOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '设置',
    name: 'setting',
    path: '/setting',
    children: [
      {
        title: '用户管理',
        name: 'setting-user',
        path: '/setting/user',
        component: import('@/pages/setting/user'),
        children: [
          {
            title: '新增用户',
            name: 'setting-user-add',
            path: '/setting/user/add',
            component: import('@/pages/setting/user/add'),
            meta: {
              hideMenu: true,
            },
          },
          {
            title: '编辑用户',
            name: 'setting-user-edit',
            path: '/setting/user/edit/:id',
            component: import('@/pages/setting/user/add'),
            meta: {
              hideMenu: true,
            },
          },
        ],
      },
      {
        title: '菜单管理',
        name: 'setting-menu',
        path: '/setting/menu',
        component: import('@/pages/setting/menu'),
      },
    ],
    icon: <SettingOutlined />,
  },
]

export default routes
