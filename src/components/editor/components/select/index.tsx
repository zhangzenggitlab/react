import type { CSSProperties, ReactNode } from 'react'

import { Select as AntdSelect } from 'antd'

export interface SelectOption<ValueType extends string = string> {
  label: ReactNode
  value: ValueType
  disabled?: boolean
}

interface SelectProps<ValueType extends string = string> {
  value: ValueType
  options: Array<SelectOption<ValueType>>
  onChange: (value: ValueType) => void
  width?: number
  placeholder?: string
  disabled?: boolean
  className?: string
  style?: CSSProperties
}

export function Select<ValueType extends string = string>({
  value,
  options,
  onChange,
  width = 124,
  placeholder,
  disabled = false,
  className = '',
  style,
}: SelectProps<ValueType>) {
  return (
    <AntdSelect<ValueType>
      value={value}
      options={options}
      size="small"
      disabled={disabled}
      placeholder={placeholder}
      className={className}
      style={{ width, ...style }}
      onChange={onChange}
    />
  )
}
