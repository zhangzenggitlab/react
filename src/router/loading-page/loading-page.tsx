import React from 'react'
import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'

export const LoadingPage = (props: { Child: Promise<{ default: React.ComponentType }> }): React.ReactElement => {
  const { Child } = props

  const [element, setElement] = React.useState<React.ReactElement>(
    <Spin spinning={true} indicator={<LoadingOutlined spin />} />
  )

  React.useEffect(() => {
    Child.then(({ default: Component }) => {
      if ((Component as BaseFc<unknown, unknown>).beforeEnter) {
        setElement(<Spin spinning={true} indicator={<LoadingOutlined spin />} />)
        ;(Component as BaseFc<unknown, unknown>).beforeEnter?.().then((res) => {
          console.log('res', res)

          setElement(<Component />)
        })
      } else {
        setElement(<Component />)
      }
    })
  }, [Child])

  return element
}
