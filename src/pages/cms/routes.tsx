import { ReadOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: 'CMS管理',
    name: 'cms',
    path: '/cms',
    component: () => import('@/pages/cms'),
    drawer: [{ name: 'cms-details' }],
    icon: <ReadOutlined />,
    meta: {
      sort: 4,
    },
    children: [
      {
        title: '新增内容',
        name: 'cms-add',
        path: '/cms/add',
        component: () => import('@/pages/cms/add'),
        meta: {
          hideMenu: true,
        },
      },
      {
        title: '编辑内容',
        name: 'cms-edit',
        path: '/cms/edit/:id',
        component: () => import('@/pages/cms/add'),
        meta: {
          hideMenu: true,
        },
      },
      {
        title: '内容详情',
        name: 'cms-details',
        path: '/cms/details/:id',
        component: () => import('@/pages/cms/details'),
        meta: {
          hideMenu: true,
        },
      },
    ],
  },
]

export default routes
