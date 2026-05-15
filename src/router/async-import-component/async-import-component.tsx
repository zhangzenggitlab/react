import React from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { LoadingOutlined } from '@ant-design/icons'
import { Skeleton } from 'antd'
import { Spin } from '@/components'

export interface AsyncImportComponentProps extends Omit<RouterConfig, 'element' | 'children'> {
  element?: () => Promise<unknown> | null
}

export const AsyncImportComponent = (props: AsyncImportComponentProps) => {
  const [LazyElement, setLazyElement] = React.useState<React.ReactElement | null>(null)
  const params = useParams()
  const location = useLocation()
  const [searchParams] = useSearchParams()

  React.useEffect(() => {
    if (typeof props.element === 'function') {
      props?.element?.()?.then(async ({ default: Element }) => {
        let res: Awaited<ReturnType<typeof Element.beforeEnter>>
        const loading = props?.meta?.loading || 'skeleton'

        if (loading === 'skeleton') {
          setLazyElement(<Skeleton />)
        }

        if (loading === 'spin') {
          setLazyElement(<Spin spinning={true} indicator={<LoadingOutlined spin />} />)
        }

        // if (Element?.beforeEnter) {
        //   res = await Element?.beforeEnter({ ...props, ...params })
        // }

        setLazyElement(
          <Element
          // {...props}
          // {...res}
          // {...location}
          // params={params}
          // query={searchParams}
          // title={props.title}
          // router={props}
          // key={location.pathname}
          />
        )
      })
    }
  }, [props])

  return LazyElement
}
