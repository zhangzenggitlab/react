import { SettingOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '设置',
    name: 'setting',
    path: '/setting',
    meta: {
      sort: 999,
    },
    children: [
      {
        title: '用户管理',
        name: 'setting-user',
        path: '/setting/user',
        component: () => import('@/pages/setting/user'),
        drawer: [{ name: 'setting-user-details' }],
        children: [
          {
            path: '/setting/user/details/:id',
            name: 'setting-user-details',
            title: '用户详情',
            component: () => import('@/pages/setting/user/details'),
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
        component: () => import('@/pages/setting/menu'),
        meta: {
          permissions: 'setting:menu',
        },
      },
      {
        title: '角色管理',
        name: 'setting-role',
        path: '/setting/role',
        component: () => import('@/pages/setting/role'),
      },
      {
        title: '部门管理',
        name: 'setting-department',
        path: '/setting/department',
        component: () => import('@/pages/setting/departmemt'),
      },
      {
        title: '字典管理',
        name: 'setting-dict',
        path: '/setting/dict',
        component: () => import('@/pages/setting/dict'),
        children: [
          {
            path: '/setting/dict/data/:dictType',
            name: 'setting-dict-data',
            title: '字典数据',
            component: () => import('@/pages/setting/dict/data'),
            meta: {
              hideMenu: true,
            },
          },
        ],
      },
      {
        title: '通知公告',
        name: 'setting-notice',
        path: '/setting/notice',
        component: () => import('@/pages/setting/notice'),
      },
    ],
    icon: <SettingOutlined />,
  },
]

export default routes
