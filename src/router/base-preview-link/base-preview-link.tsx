import { useLocation } from 'react-router-dom'

import { BaseLink, type BaseLinkProps } from '../base-link'

function buildSearch(query?: Record<string, unknown>): string {
  if (!query) return ''

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value != null) params.append(key, String(value))
  }

  const str = params.toString()
  return str ? `?${str}` : ''
}

export interface BasePreviewLinkProps extends Omit<BaseLinkProps, 'to'> {
  // /** 路由path */
  to: string
  /** 路由参数 */
  query?: Record<string, unknown>
}

/**
 * 路由需要被配置为抽屉类型
 * 抽屉预览打开窗口
 */
export const BasePreviewLink = (props: BasePreviewLinkProps) => {
  const { query = {} } = props

  const location = useLocation()

  return (
    <BaseLink
      to={{
        pathname: location.pathname + '/preview' + props.to,
        search: buildSearch(query),
      }}
    >
      {props.children}
    </BaseLink>
  )
}
