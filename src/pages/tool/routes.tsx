import { ToolOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: '工具栏',
    name: 'tool',
    path: '/tool',
    icon: <ToolOutlined />,
    meta: {
      sort: 3,
    },
    children: [
      {
        title: '富文本',
        name: 'tool-editor',
        path: '/tool/editor',
        component: () => import('@/pages/editor'),
      },
    ],
  },
]

export default routes
