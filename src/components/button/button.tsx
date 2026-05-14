import React from 'react'
import { Button as AntButton } from 'antd'
import type { ButtonProps as AntButtonProps } from 'antd'

export interface ButtonProps extends Partial<AntButtonProps> {
  onClick?: () => Promise<void> | void
}

export const Button = (props: ButtonProps) => {
  const { children, ...prop } = props

  const [loading, setLoading] = React.useState<boolean>(false)

  return (
    <AntButton
      loading={loading}
      {...prop}
      onClick={() => {
        if (props?.onClick && $.utils.tool.isAsyncFunction(props?.onClick)) {
          setLoading(true)

          void Promise.resolve(props?.onClick?.()).finally(() => {
            setLoading(false)
          })

          return
        }

        props?.onClick?.()
      }}
    >
      {children}
    </AntButton>
  )
}
