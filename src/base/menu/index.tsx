import { Menu, type MenuProps } from 'antd'
import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { menuInitialState } from '@/store/menu-store'

type BaseMenuProps = {
  collapsed?: boolean
  className?: string
}

function normalizePath(path: string) {
  if (path === '/') return path
  return path.replace(/\/+$/, '')
}

function collectMenuPathKeys(items: MenuProps['items']): string[] {
  if (!items?.length) return []

  const keys: string[] = []

  for (const item of items) {
    if (!item || item.type === 'divider') continue

    if ('key' in item && typeof item.key === 'string' && item.key.startsWith('/')) {
      keys.push(normalizePath(item.key))
    }

    if ('children' in item && Array.isArray(item.children)) {
      keys.push(...collectMenuPathKeys(item.children))
    }
  }

  return keys
}

function getSelectedMenuKey(pathname: string, menuPathKeys: string[]) {
  const currentPath = normalizePath(pathname)
  const matched = menuPathKeys.filter((pathKey) => currentPath === pathKey || currentPath.startsWith(`${pathKey}/`))
  if (!matched.length) return undefined
  return matched.sort((a, b) => b.length - a.length)[0]
}

export default function BaseMenu({ collapsed = false, className }: BaseMenuProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const menuItems = menuInitialState.routeConvertAntdMenu
  const menuPathKeys = useMemo(() => collectMenuPathKeys(menuItems), [menuItems])
  const selectedKey = useMemo(
    () => getSelectedMenuKey(location.pathname, menuPathKeys),
    [location.pathname, menuPathKeys]
  )

  function handleMenuClick({ key }: { key: string }) {
    if (key.startsWith('/')) {
      navigate(key)
    }
  }

  return (
    <Menu
      className={className}
      inlineCollapsed={collapsed}
      items={menuItems}
      mode="inline"
      selectedKeys={selectedKey ? [selectedKey] : []}
      onClick={handleMenuClick}
    />
  )
}
