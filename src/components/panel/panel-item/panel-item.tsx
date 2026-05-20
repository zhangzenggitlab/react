import { css } from '@emotion/css'
import { theme } from 'antd'
import clsx from 'clsx'

export interface PanelItemProps extends BaseComponent {
  loading?: boolean
  rightNodes?: React.ReactNode | string | null
  title?: string | React.ReactNode
  /** 是否显示标题块 */
  titleBlock?: boolean
}

export const PanelItem = (props: PanelItemProps) => {
  const { borderRadius, colorBgContainer, padding, fontSizeLG, boxShadowTertiary } = theme.getDesignToken()
  const { title = '', children = '', rightNodes = null, className = '', style = {}, titleBlock = false } = props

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
      {
        <div className="title flex justify-between items-center">
          <div className="flex items-center">
            {titleBlock && <span className="inline-block w-1 h-3.5 mr-2 rounded-sm bg-[#1677ff]" />}
            {<span style={{ fontSize: fontSizeLG }}>{title}</span>}
          </div>
          {rightNodes && <span>{rightNodes}</span>}
        </div>
      }
      {children}
    </div>
  )
}

const panel = css``
