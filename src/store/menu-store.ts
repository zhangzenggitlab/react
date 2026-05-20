import type { MenuProps } from 'antd'

import { getRouteConfigs } from '@/common/utils/route-config'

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
