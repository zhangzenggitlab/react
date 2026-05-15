import type { MenuProps } from 'antd'

type RouteModule = {
  default: RouterConfig[]
}

const modules = import.meta.glob<RouteModule>('@/pages/**/routes.tsx', { eager: true })

export interface MenuState {
  routes: RouterConfig[]
  routeConvertAntdMenu: MenuProps['items']
}

export type MenuAction =
  | {
      type: 'menu/refresh'
      payload?: RouterConfig[]
    }
  | {
      type: 'menu/set-routes'
      payload: RouterConfig[]
    }

function getRouteConfigs(): RouterConfig[] {
  return Object.values(modules).flatMap((module) => module.default ?? [])
}

function createMenuState(routes: RouterConfig[]): MenuState {
  return {
    routes,
    routeConvertAntdMenu: $.utils.ant.routeConvertAntdMenu(routes),
  }
}

export const menuInitialState: MenuState = createMenuState(getRouteConfigs())

export function menuStoreReducer(state: MenuState = menuInitialState, action: MenuAction): MenuState {
  switch (action.type) {
    case 'menu/set-routes':
      return createMenuState(action.payload)
    case 'menu/refresh':
      return createMenuState(action.payload ?? getRouteConfigs())
    default:
      return state
  }
}
