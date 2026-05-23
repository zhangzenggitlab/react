import { ReadOutlined } from '@ant-design/icons'

const routes: RouterConfig[] = [
  {
    title: 'CMS管理',
    name: 'cms',
    path: '/cms',
    icon: <ReadOutlined />,
    meta: {
      sort: 4,
    },
    children: [
      {
        title: '内容管理',
        name: 'cms-content',
        path: '/cms/content',
        children: [
          {
            title: '内容列表',
            name: 'cms-content-list',
            path: '/cms/content/list',
            component: () => import('@/pages/cms'),
            drawer: [{ name: 'cms-content-details' }],
            children: [
              {
                title: '内容详情',
                name: 'cms-content-details',
                path: '/cms/content/details/:id',
                component: () => import('@/pages/cms/details'),
                meta: {
                  hideMenu: true,
                },
              },
            ],
          },
          {
            title: '新增内容',
            name: 'cms-content-add',
            path: '/cms/content/add',
            component: () => import('@/pages/cms/add'),
          },
          {
            title: '草稿箱',
            name: 'cms-content-draft',
            path: '/cms/content/draft',
            component: () => import('@/pages/cms/content/draft'),
          },
          {
            title: '回收站',
            name: 'cms-content-recycle',
            path: '/cms/content/recycle',
            component: () => import('@/pages/cms/content/recycle'),
          },
          {
            title: '编辑内容',
            name: 'cms-content-edit',
            path: '/cms/content/edit/:id',
            component: () => import('@/pages/cms/add'),
            meta: {
              hideMenu: true,
            },
          },
        ],
      },
      {
        title: '分类管理',
        name: 'cms-category',
        path: '/cms/category',
        component: () => import('@/pages/cms/category'),
      },
      {
        title: '标签管理',
        name: 'cms-tag',
        path: '/cms/tag',
        component: () => import('@/pages/cms/tag'),
      },
      {
        title: '评论管理',
        name: 'cms-comment',
        path: '/cms/comment',
        component: () => import('@/pages/cms/comment'),
      },
      {
        title: '媒体库',
        name: 'cms-media',
        path: '/cms/media',
        component: () => import('@/pages/cms/media'),
      },
      {
        title: 'SEO管理',
        name: 'cms-seo',
        path: '/cms/seo',
        component: () => import('@/pages/cms/seo'),
      },
    ],
  },
]

export default routes
