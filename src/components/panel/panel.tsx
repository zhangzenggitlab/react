import React from 'react'
import { theme } from 'antd'
import clsx from 'clsx'

import { Spin } from '../spin'
import { PanelItem } from './panel-item'

export interface PanelProps extends BaseComponent {
  loading?: boolean
  title?: string | React.ReactNode
}

interface PanelType extends React.ForwardRefExoticComponent<PanelProps & React.RefAttributes<HTMLDivElement>> {
  Item: typeof PanelItem
}

export const Panel = React.forwardRef((props, ref) => {
  const { fontSizeXL, colorTextHeading } = theme.getDesignToken()
  const { title = '', children = '', loading = false, className = '' } = props

  if (loading) {
    return <Spin />
  }

  return (
    <div className={clsx('panel', className)} ref={ref}>
      {title && (
        <div style={{ color: colorTextHeading, fontSize: fontSizeXL }} className="font-semibold">
          {title}
        </div>
      )}
      {children}
    </div>
  )
}) as PanelType

Panel.Item = PanelItem
