import { HomeOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '工作台',
    name: 'dashboard',
    path: '/dashboard',
    component: () => import('@/pages/dashboard'),
    icon: <HomeOutlined />,
    meta: {
      hideBreadcrumb: true,
      sort: 1,
    },
  },
]

export default routes
