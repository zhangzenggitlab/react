import React from 'react'
import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'
import { useParams } from 'react-router'

export const LoadingPage = (props: { Child: Promise<{ default: React.ComponentType }> }): React.ReactElement => {
  const { Child } = props

  const params = useParams()

  const [element, setElement] = React.useState<React.ReactElement>(
    <Spin spinning={true} indicator={<LoadingOutlined spin />} />
  )

  React.useEffect(() => {
    Child.then(({ default: Component }) => {
      if (isBaseFc(Component)) {
        setElement(<Spin spinning={true} indicator={<LoadingOutlined spin />} />)
        ;(Component as BaseFc<unknown, unknown>).beforeEnter?.({ ...params }).then((res) => {
          setElement(<Component {...(res as unknown as Record<string, unknown>)} />)
        })
      } else {
        setElement(<Component />)
      }
    })
  }, [Child])

  return element
}

function isBaseFc(component: React.ComponentType): component is BaseFc<unknown, Record<string, unknown>> {
  return 'beforeEnter' in component && typeof (component as BaseFc<unknown, unknown>).beforeEnter === 'function'
}
