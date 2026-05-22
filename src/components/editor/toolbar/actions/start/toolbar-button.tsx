import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  icon?: ReactNode
}

export function ToolbarButton({ active = false, icon, className = '', children, style, ...rest }: ToolbarButtonProps) {
  return (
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
      {...rest}
    >
      {icon ?? children}
    </button>
  )
}
