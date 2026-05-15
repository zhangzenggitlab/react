import { HomeOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '工作台',
    path: '/dashboard',
    component: import('@/pages/dashboard'),
    icon: <HomeOutlined />,
    meta: {
      hideBreadcrumb: true,
    },
  },
]

export default routes
