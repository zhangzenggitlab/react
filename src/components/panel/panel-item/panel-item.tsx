import { css } from '@emotion/css'
import { theme } from 'antd'
import clsx from 'clsx'

export interface PanelItemProps extends BaseComponent {
  loading?: boolean
  rightNodes?: React.ReactNode | string | null
  title?: string | React.ReactNode
}

export const PanelItem = (props: PanelItemProps) => {
  const { borderRadius, colorBgContainer, padding, fontSizeLG, boxShadowTertiary } = theme.getDesignToken()
  const { title = '', children = '', rightNodes = null, className = '', style = {} } = props

  return (
    <div
      className={clsx(panel, 'panel-item', className)}
      style={{
        borderRadius: borderRadius,
        backgroundColor: colorBgContainer,
        padding: padding,
        ...style,
        boxShadow: boxShadowTertiary,
      }}
    >
      {title ||
        (rightNodes && (
          <div className="title flex justify-between">
            {title && <span style={{ fontSize: fontSizeLG }}>{title}</span>}
            {rightNodes && <span>{rightNodes}</span>}
          </div>
        ))}
      {children}
    </div>
  )
}

const panel = css``
