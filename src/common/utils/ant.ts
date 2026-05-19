import type { TreeNodeProps, MenuProps } from 'antd'

/**
 * AntTableColumn 处理
 * @param columns  AntDesign->Table配置
 * T 泛型一般传递render第二个参数对象的ts类型
 */
export const AntTableColumns = <T>(columns: AntTableColumnsProps<T>[]) => {
  const column: AntTableColumnsProps<T>[] = []

  for (const e of columns) {
    if (e.render) {
      column.push({
        ...e,
        render: (value, record, index) => e.render?.(value, record, index),
      })
    }

    if (!e.render) {
      column.push({
        ...e,
        render: (val) => {
          if (!val) return '-'
          if (e.valueType) return returnByValueType(e.valueType, val as number)
          return val
        },
      })
    }
  }

  return column
}

/**
 * 根据valueType格式化日期
 * @param type
 * @param str
 */
export function returnByValueType(type: AntTableColumnsProps['valueType'], str: number): string {
  let val = '-'

  switch (type) {
    case 'mm':
      val = $.utils.date.formatDate(str, 'YYYY-MM-dd hh:mm')
      break
    case 'ss':
      val = $.utils.date.formatDate(str, 'YYYY-MM-dd hh:mm')
      break
    case 'date':
      val = $.utils.date.formatDate(str, 'YYYY-MM-dd hh:mm:ss')
      break
    case 'day':
      val = $.utils.date.formatDate(str, 'YYYY-MM-dd')
      break
    case 'mouth':
      val = $.utils.date.formatDate(str, 'YYYY-MM')
      break
    case 'year':
      val = $.utils.date.formatDate(str, 'YYYY')
      break
    default:
      break
  }

  return val
}

/**
 * 过滤treeSelect筛选
 * @param inputValue
 * @param treeNode
 */
export function filterTreeNode(inputValue: string, treeNode: TreeNodeProps) {
  return (treeNode.title as string).indexOf(inputValue) > -1
}

function compareRouteBySort(a: RouterConfig, b: RouterConfig) {
  return (a.meta?.sort ?? Infinity) - (b.meta?.sort ?? Infinity)
}

/** 将路由转换为antd菜单 */
export function routeConvertAntdMenu(routes: RouterConfig[]): MenuProps['items'] {
  if (!routes.length) return []

  return [...routes].sort(compareRouteBySort).reduce<NonNullable<MenuProps['items']>>((menuItems, route) => {
    // hideMenu=true 的路由不出现在左侧菜单
    if (route.meta?.hideMenu) return menuItems

    const children = route.children?.length ? routeConvertAntdMenu(route.children) : undefined

    menuItems.push({
      key: route.path,
      label: route.title,
      ...(route.icon ? { icon: route.icon } : {}),
      ...(children?.length ? { children } : {}),
    })

    return menuItems
  }, [])
}
