import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  icon?: ReactNode
}

export function ToolbarButton({ active = false, icon, className = '', children, ...rest }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      className={`editor-toolbar-button inline-flex h-8 min-w-8 items-center justify-center rounded px-2 text-sm transition ${
        active
          ? 'bg-blue-600 text-white hover:bg-blue-500'
          : 'text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40'
      } ${className}`.trim()}
      {...rest}
    >
      {icon ?? children}
    </button>
  )
}

export function ToolbarDivider() {
  return <div className="mx-1 h-5 w-px bg-gray-200" />
}
