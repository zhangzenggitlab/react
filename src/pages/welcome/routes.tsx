import { ReadOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '项目文档',
    name: 'welcome',
    path: '/welcome',
    component: () => import('@/pages/welcome'),
    icon: <ReadOutlined />,
    meta: {
      sort: 0,
    },
  },
]

export default routes
