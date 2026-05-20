import { matchPath } from 'react-router'

type RouteModule = {
  default: RouterConfig[]
}

const modules = import.meta.glob<RouteModule>('@/pages/**/routes.tsx', { eager: true })

const routeConfigs = Object.values(modules).flatMap((module) => module.default ?? [])

/** 聚合所有页面路由配置（与菜单、router 同源） */
export function getRouteConfigs(): RouterConfig[] {
  return routeConfigs
}

export function normalizePath(path: string) {
  if (!path || path === '/') return '/'
  return path.replace(/\/+$/, '')
}

/** pathname 是否命中该路由（含动态段、父级前缀） */
export function isRouteMatched(routePath: string, pathname: string) {
  const route = normalizePath(routePath)
  const current = normalizePath(pathname)

  if (matchPath({ path: route, end: true }, current)) return true

  return route !== '/' && current.startsWith(`${route}/`)
}

/** 从根到当前页的匹配链路（面包屑、层级 meta） */
export function findRouteChain(routes: RouterConfig[], pathname: string): RouterConfig[] {
  for (const route of routes) {
    if (!isRouteMatched(route.path, pathname)) continue

    const childrenChain = route.children?.length ? findRouteChain(route.children, pathname) : []
    if (childrenChain.length) {
      return [route, ...childrenChain]
    }

    return [route]
  }

  return []
}

/** 按 pathname 取最深层匹配路由 */
export function findRouteByPath(routes: RouterConfig[], pathname: string): RouterConfig | undefined {
  return findRouteChain(routes, pathname).at(-1)
}

/** 按 name 查找路由（菜单、抽屉跳转更稳定） */
export function findRouteByName(routes: RouterConfig[], name: string): RouterConfig | undefined {
  for (const route of routes) {
    if (route.name === name) return route
    if (route.children?.length) {
      const found = findRouteByName(route.children, name)
      if (found) return found
    }
  }
  return undefined
}
