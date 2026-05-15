import React from 'react'
import { Button as AntButton } from 'antd'
import type { ButtonProps as AntButtonProps } from 'antd'

type ButtonClickEvent = Parameters<NonNullable<AntButtonProps['onClick']>>[0]
type ButtonClickHandler = (event: ButtonClickEvent) => void | Promise<void>

export interface ButtonProps extends Omit<Partial<AntButtonProps>, 'onClick'> {
  onClick?: ButtonClickHandler
}

export const Button = (props: ButtonProps) => {
  const { children, onClick, ...prop } = props

  const [loading, setLoading] = React.useState<boolean>(false)

  const handleClick: NonNullable<AntButtonProps['onClick']> = event => {
    if (!onClick) return

    const result = onClick(event)
    if (result && typeof (result as Promise<void>).then === 'function') {
      setLoading(true)
      void Promise.resolve(result).finally(() => {
        setLoading(false)
      })
    }
  }

  return (
    <AntButton
      loading={loading}
      {...prop}
      onClick={handleClick}
    >
      {children}
    </AntButton>
  )
}
