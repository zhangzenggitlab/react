import { EditOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '富文本',
    name: 'editor',
    path: '/editor',
    component: () => import('@/pages/editor'),
    icon: <EditOutlined />,
    meta: {
      sort: 3,
      hideMenu: true,
    },
  },
]

export default routes
