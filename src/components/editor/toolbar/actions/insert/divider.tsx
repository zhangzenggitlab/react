import React from 'react'
import { Button, ColorPicker, InputNumber, Popover, Select } from 'antd'

import type { Editor } from '@/components/editor/core/editor'

import { ToolbarButton } from '../start/toolbar-button'

const DEFAULT_WIDTH = 100
const DEFAULT_HEIGHT = 1
const DEFAULT_COLOR = '#e5e7eb'
const DEFAULT_WIDTH_UNIT = '%'
const DEFAULT_HEIGHT_UNIT = 'px'

type WidthUnit = '%' | 'px'
type HeightUnit = 'px' | 'rem'

function formatWidth(value: number, unit: WidthUnit) {
  if (unit === '%') {
    return `${Math.max(10, Math.min(100, Math.round(value)))}%`
  }

  return `${Math.max(20, Math.round(value))}px`
}

function formatHeight(value: number, unit: HeightUnit) {
  if (unit === 'rem') {
    const next = Math.max(0.0625, Math.min(2, value))
    return `${Number(next.toFixed(3))}rem`
  }

  return `${Math.max(1, Math.round(value))}px`
}

function insertDivider(
  editor: Editor,
  width: number,
  widthUnit: WidthUnit,
  height: number,
  heightUnit: HeightUnit,
  color: string,
) {
  return editor
    .chain()
    .focus()
    .insertContent({
      type: 'horizontalRule',
      attrs: {
        dividerWidth: formatWidth(width, widthUnit),
        dividerHeight: formatHeight(height, heightUnit),
        dividerColor: color,
      },
    })
    .run()
}

export function InsertDivider(editor: Editor) {
  const [open, setOpen] = React.useState(false)
  const [width, setWidth] = React.useState<number>(DEFAULT_WIDTH)
  const [widthUnit, setWidthUnit] = React.useState<WidthUnit>(DEFAULT_WIDTH_UNIT)
  const [height, setHeight] = React.useState<number>(DEFAULT_HEIGHT)
  const [heightUnit, setHeightUnit] = React.useState<HeightUnit>(DEFAULT_HEIGHT_UNIT)
  const [color, setColor] = React.useState<string>(DEFAULT_COLOR)
  const [error, setError] = React.useState<string | null>(null)

  const resetForm = React.useCallback(() => {
    setWidth(DEFAULT_WIDTH)
    setWidthUnit(DEFAULT_WIDTH_UNIT)
    setHeight(DEFAULT_HEIGHT)
    setHeightUnit(DEFAULT_HEIGHT_UNIT)
    setColor(DEFAULT_COLOR)
    setError(null)
  }, [])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      resetForm()
    }
  }

  const handleInsert = () => {
    const ok = insertDivider(editor, width, widthUnit, height, heightUnit, color)
    if (!ok) {
      setError('插入失败，请重试')
      return
    }
    handleOpenChange(false)
  }

  return (
    <Popover
      trigger="click"
      open={open}
      placement="bottomLeft"
      onOpenChange={handleOpenChange}
      content={
        <div className="w-72 space-y-3">
          <div className="space-y-1">
            <div className="text-xs text-gray-500">宽度</div>
            <div className="flex gap-2">
              <InputNumber
                size="small"
                min={widthUnit === '%' ? 10 : 20}
                max={widthUnit === '%' ? 100 : 1200}
                value={width}
                style={{ width: '100%' }}
                onChange={(value) => {
                  setWidth((value as number) ?? DEFAULT_WIDTH)
                  if (error) setError(null)
                }}
              />
              <Select<WidthUnit>
                size="small"
                value={widthUnit}
                style={{ width: 74 }}
                options={[
                  { label: '%', value: '%' },
                  { label: 'px', value: 'px' },
                ]}
                onChange={(value) => {
                  setWidthUnit(value)
                  if (error) setError(null)
                }}
              />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-gray-500">高度</div>
            <div className="flex gap-2">
              <InputNumber
                size="small"
                min={heightUnit === 'px' ? 1 : 0.0625}
                max={heightUnit === 'px' ? 12 : 2}
                step={heightUnit === 'px' ? 1 : 0.0625}
                value={height}
                style={{ width: '100%' }}
                onChange={(value) => {
                  setHeight((value as number) ?? DEFAULT_HEIGHT)
                  if (error) setError(null)
                }}
              />
              <Select<HeightUnit>
                size="small"
                value={heightUnit}
                style={{ width: 74 }}
                options={[
                  { label: 'px', value: 'px' },
                  { label: 'rem', value: 'rem' },
                ]}
                onChange={(value) => {
                  setHeightUnit(value)
                  if (error) setError(null)
                }}
              />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-gray-500">颜色</div>
            <ColorPicker
              disabledAlpha
              format="hex"
              value={color}
              showText
              presets={[
                { label: '标准色', colors: ['#e5e7eb', '#d1d5db', '#9ca3af', '#1677ff', '#22c55e', '#ef4444'] },
                { label: '浅色', colors: ['#f3f4f6', '#e2e8f0', '#dbeafe', '#dcfce7', '#fee2e2', '#fef3c7'] },
              ]}
              onChangeComplete={(value) => setColor(value.toHexString())}
            />
          </div>
          {error ? <div className="text-xs text-red-500">{error}</div> : null}
          <div className="flex justify-end gap-2 pt-1">
            <Button size="small" onClick={() => handleOpenChange(false)}>
              取消
            </Button>
            <Button type="primary" size="small" onClick={handleInsert}>
              插入间隔线
            </Button>
          </div>
        </div>
      }
    >
      <ToolbarButton
        title="插入间隔线"
        icon={
          <span className="inline-flex w-4 items-center justify-center">
            <span className="block h-px w-4 bg-current" />
          </span>
        }
      />
    </Popover>
  )
}
