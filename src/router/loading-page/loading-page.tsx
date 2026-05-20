import React from 'react'
import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'
import { useLocation, useParams } from 'react-router'

const spin = (
  <div className="w-full h-full flex items-center justify-center">
    <Spin spinning={true} indicator={<LoadingOutlined spin />} />
  </div>
)
export const LoadingPage = (props: {
  Child: () => Promise<{ default: React.ComponentType }>
  title: string
}): React.ReactElement => {
  const { Child, title } = props

  const { pathname } = useLocation()
  const params = useParams()
  const paramsKey = JSON.stringify(params)

  const [element, setElement] = React.useState<React.ReactElement>(spin)

  React.useEffect(() => {
    let ignore = false
    const routeParams = JSON.parse(paramsKey) as Record<string, string | undefined>

    Child().then(({ default: Component }) => {
      if (ignore) return

      if (isBaseFc(Component)) {
        ;(Component as BaseFc<unknown, unknown>).beforeEnter?.({ ...routeParams }).then((res) => {
          if (ignore) return
          setElement(<Component title={title} {...(res as unknown as Record<string, unknown>)} />)
        })
      } else {
        setElement(<Component />)
      }
    })

    return () => {
      ignore = true
    }
  }, [pathname, Child, paramsKey, title])

  return element
}

function isBaseFc(component: React.ComponentType): component is BaseFc<unknown, Record<string, unknown>> {
  return 'beforeEnter' in component && typeof (component as BaseFc<unknown, unknown>).beforeEnter === 'function'
}
