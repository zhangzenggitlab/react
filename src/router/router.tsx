import { type ComponentType } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'

import BaseLogin from '@/base/login'
import BaseHome from '@/base/home'
import { LoadingPage } from './loading-page/loading-page'
import { NotFound } from '@/base/not-found'
import { ErrorPage } from '@/base/error-page'
import Permission from '@/base/permission'

type PageModule = {
  default: ComponentType
}

type AppRouteConfig = Omit<RouteObject, 'children' | 'lazy' | 'Component' | 'element' | 'index'> & {
  component?: Promise<PageModule>
  children?: AppRouteConfig[]
  index?: false
}

type RouteModule = {
  default: AppRouteConfig[]
}

const modules = import.meta.glob<RouteModule>('@/pages/**/routes.tsx', { eager: true })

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

function lazyLoad(): RouteObject[] {
  return Object.values(modules).flatMap(({ default: routes }) => flattenRoutes(routes))
}

function flattenRoutes(routes: AppRouteConfig[]): RouteObject[] {
  return routes.flatMap(({ component, children, ...route }) => {
    const currentRoute = component
      ? [
          {
            ...route,
            lazy: async () => ({
              element: <LoadingPage Child={component} />,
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
