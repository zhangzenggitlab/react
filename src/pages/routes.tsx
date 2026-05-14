const routes: RouterConfig[] = [
  {
    title: '登录',
    path: '/login',
    component: import('@/pages/login'),
    children: [
      {
        title: '登录',
        path: '/login/home',
        component: import('@/pages/home'),
      },
    ],
  },
]

export default routes
