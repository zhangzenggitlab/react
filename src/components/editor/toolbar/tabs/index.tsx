import React from 'react'

export interface TabItem {
  key: string
  label: React.ReactNode
  disabled?: boolean
}

interface TabsProps {
  items: TabItem[]
  activeKey: string
  onChange: (key: string) => void
  className?: string
}

export function Tabs({ items, activeKey, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex items-end gap-7 border-b border-gray-100 ${className}`}>
      {items.map((item) => {
        const isActive = item.key === activeKey

        return (
          <button
            key={item.key}
            type="button"
            disabled={item.disabled}
            onClick={() => onChange(item.key)}
            className={`relative -mb-px inline-flex h-9 items-center justify-center px-0 text-[14px] font-medium leading-none transition-colors focus:outline-none ${
              isActive ? 'text-blue-500' : 'text-black hover:text-gray-700'
            } ${item.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
          >
            {item.label}
            {isActive ? (
              <span className="absolute bottom-0 left-1/2 h-0.5 w-[28px] -translate-x-1/2 rounded-full bg-blue-500" />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
