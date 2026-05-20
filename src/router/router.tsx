import { createBrowserRouter, type RouteObject } from 'react-router'

import BaseLogin from '@/base/login'
import BaseHome from '@/base/home'
import { getRouteConfigs } from '@/common/utils/route-config'
import { LoadingPage } from './loading-page/loading-page'
import { NotFound } from '@/base/not-found'
import { ErrorPage } from '@/base/error-page'
import { Permission } from '@/base/permission'
import { DrawerPage } from './drawer-page'

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: BaseLogin,
  },
  {
    path: '/',
    Component: BaseHome,
    ErrorBoundary: ErrorPage,
    children: [{ path: '/*', Component: NotFound }, { path: '/permission', Component: Permission }, ...lazyLoad()],
  },
])

/** 注册模块内的路由 */
function lazyLoad(): RouteObject[] {
  return flattenRoutes(getRouteConfigs())
}

function flattenRoutes(routes: RouterConfig[]): RouteObject[] {
  return routes.flatMap(({ component, children, drawer, ...route }) => {
    const drawerRoutes = drawer?.length && children?.length ? registerDrawer(drawer, children) : []

    const currentRoute = component
      ? [
          {
            ...route,
            ...(drawerRoutes.length ? { children: drawerRoutes } : {}),
            lazy: async () => {
              console.log(' title={route.title', route)
              const routerConfig = { ...route, drawer, children } as RouterConfig

              const element = <LoadingPage Child={component} title={route.title} />

              if (drawer?.length) {
                return {
                  element: <DrawerPage children={element} router={routerConfig} />,
                }
              }

              return {
                element,
              }
            },
          } satisfies RouteObject,
        ]
      : []

    const nestedRoutes = children?.length ? flattenRoutes(children) : []
    return [...currentRoute, ...nestedRoutes]
  })
}

/** 注册抽屉预览子路由（挂载在父路由下，供 DrawerPage 的 Outlet 渲染） */
function registerDrawer(drawer: DrawerProps[], children: RouterConfig[]): RouteObject[] {
  return drawer.flatMap((item) => {
    const child = children.find((c) => c.name === item.name)
    if (!child?.component) return []

    return [
      {
        path: `preview${child.path}`,
        lazy: async () => ({
          element: <LoadingPage Child={child.component} title={child.title} />,
        }),
      } satisfies RouteObject,
    ]
  })
}
