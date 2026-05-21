import { DashboardOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '分析页',
    name: 'dashboard',
    path: '/dashboard',
    component: () => import('@/pages/dashboard'),
    icon: <DashboardOutlined />,
    meta: {
      hideBreadcrumb: true,
      sort: 1,
    },
  },
]

export default routes
