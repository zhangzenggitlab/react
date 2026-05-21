import { Outlet, matchPath, useLocation, useNavigate } from 'react-router-dom'
import { css } from '@emotion/css'
import { clsx } from 'clsx'

import { Button, Drawer } from '@/components'
import { normalizePath } from '@/common/utils/route-config'

/**
 * 抽屉路由
 * 需要被配置为抽屉形式打开的组件
 * @param props
 */
export function DrawerPage<T>(props: BasePage & T) {
  const location = useLocation()
  const navigate = useNavigate()
  const router = props.router
  const title = router?.title ?? ''

  const open = isDrawerPreviewOpen(router, location.pathname)
  const parentPath = normalizePath(router?.path ?? '/')
  const openInNewWindowPath = getOpenInNewWindowPath(location.pathname, parentPath)

  function onOpenInNewWindow() {
    window.open(`${openInNewWindowPath}${location.search}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div>
      {props.children}
      <Drawer
        title={title}
        size={'80%'}
        open={open}
        extra={
          <Button type={'link'} onClick={onOpenInNewWindow}>
            打开新窗口
          </Button>
        }
        className={clsx(baseLayout, 'base-layout')}
        styles={{ body: { background: 'linear-gradient(#f5f5f5, #f5f5f5 28%)', padding: 6 }, header: { padding: 6 } }}
        onClose={() => navigate(parentPath)}
      >
        <div style={{ width: '100%', height: '100%' }}>
          <Outlet />
        </div>
      </Drawer>
    </div>
  )
}

/** 当前 pathname 是否命中本页配置的抽屉预览子路由 */
function isDrawerPreviewOpen(router: RouterConfig | undefined, pathname: string) {
  if (!router?.drawer?.length || !router.children?.length) return false

  const parentPath = normalizePath(router.path)
  const current = normalizePath(pathname)

  return router.drawer.some((item) => {
    const child = router.children!.find((c) => c.name === item.name)
    if (!child) return false

    const previewPath = `${parentPath}/preview${normalizePath(child.path)}`
    return matchPath({ path: previewPath, end: true }, current) != null
  })
}

function getOpenInNewWindowPath(pathname: string, parentPath: string): string {
  const normalizedPathname = normalizePath(pathname)
  const previewPrefix = `${normalizePath(parentPath)}/preview`

  if (!normalizedPathname.startsWith(previewPrefix)) return normalizedPathname

  const previewContentPath = normalizedPathname.slice(previewPrefix.length)
  return normalizePath(previewContentPath || '/')
}

const baseLayout = css`
  width: 100%;
`
