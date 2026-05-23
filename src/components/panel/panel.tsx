import React from 'react'
import { theme } from 'antd'
import clsx from 'clsx'

import { Spin } from '../spin'
import { PanelItem } from './panel-item'

export interface PanelProps extends BaseComponent {
  loading?: boolean
  title?: string | React.ReactNode
}

function PanelComponent(props: PanelProps) {
  const { fontSizeXL, colorTextHeading } = theme.getDesignToken()
  const { title = '', children = '', loading = false, className = '' } = props

  if (loading) {
    return <Spin />
  }

  return (
    <div className={clsx('panel', className)}>
      {title && (
        <div style={{ color: colorTextHeading, fontSize: fontSizeXL }} className="font-semibold">
          {title}
        </div>
      )}
      {children}
    </div>
  )
}

export const Panel = PanelComponent as typeof PanelComponent & { Item: typeof PanelItem }

Panel.Item = PanelItem
