import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Tooltip } from 'antd'

interface ToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  icon?: ReactNode
}

export function ToolbarButton({ active = false, icon, className = '', children, style, ...rest }: ToolbarButtonProps) {
  const { title, ...buttonProps } = rest

  const button = (
    <button
      type="button"
      className={`editor-toolbar-button inline-flex h-8 min-w-8 items-center justify-center rounded px-2 text-sm transition ${
        active
          ? 'hover:opacity-90'
          : 'text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40'
      } ${className}`.trim()}
      style={{
        ...(active
          ? {
              backgroundColor: '#e6f4ff',
              color: '#1677ff',
            }
          : {}),
        ...style,
      }}
      {...buttonProps}
    >
      {icon ?? children}
    </button>
  )

  if (!title) {
    return button
  }

  return (
    <Tooltip title={title} placement="bottom">
      <span className="inline-flex">{button}</span>
    </Tooltip>
  )
}
