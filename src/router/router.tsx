import { createBrowserRouter, type RouteObject } from 'react-router'

import BaseLogin from '@/base/login'
import BaseHome from '@/base/home'
import { getRouteConfigs } from '@/common/utils/route-config'
import { LoadingPage } from './loading-page/loading-page'
import { NotFound } from '@/base/not-found'
import { ErrorPage } from '@/base/error-page'
import Permission from '@/base/permission'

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
  return routes.flatMap(({ component, children, ...route }) => {
    const currentRoute = component
      ? [
          {
            ...route,
            lazy: async () => ({
              element: <LoadingPage Child={component as Promise<{ default: React.ComponentType }>} />,
            }),
          } satisfies RouteObject,
        ]
      : []

    const nestedRoutes = children?.length ? flattenRoutes(children) : []
    return [...currentRoute, ...nestedRoutes]
  })
}

/**
 * 注册抽屉路由
 */
// function registerDrawer(parent: RouterConfig, drawer: DrawerProps[], children: RouterConfig[]) {
//   drawer.forEach((item) => {
//     const findChild = children.find((i) => item.name == i.name)

//     if (!parent.children) {
//       parent.children = []
//     }

//     parent?.children?.push({
//       ...findChild,
//       Component: <AsyncImportComponent {...(findChild as unknown as AsyncImportComponentProps)} />,
//       path: parent.path + '/preview' + findChild?.path,
//     })
//   })
// }
