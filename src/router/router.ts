import type { ComponentType } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'

import BaseLogin from '@/base/login'
import BaseHome from '@/base/home'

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
    path: '/home',
    Component: BaseHome,
    children: lazyLoad(),
  },
])

function lazyLoad(): RouteObject[] {
  return Object.values(modules).flatMap(({ default: routes }) => transformRoutes(routes))
}

function transformRoutes(routes: AppRouteConfig[]): RouteObject[] {
  return routes.map(({ component, children, ...route }) => ({
    ...route,
    ...(component
      ? {
          lazy: async () => {
            const { default: Component } = await component
            return { Component }
          },
        }
      : {}),
    ...(children?.length ? { children: transformRoutes(children) } : {}),
  }))
}
