import React from 'react'
import { ColorPicker } from 'antd'

import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'

import { ToolbarButton } from './toolbar-button'

const DEFAULT_TEXT_COLOR = '#262626'
const RECENT_COLOR_LIMIT = 8
const colorPalette = [
  '#ffffff',
  '#000000',
  '#1f1f1f',
  '#1677ff',
  '#36a3f7',
  '#31a07f',
  '#e67e22',
  '#d4a72c',
  '#722ed1',
  '#f5f5f5',
  '#d9d9d9',
  '#c0d8ff',
  '#c8f5ff',
  '#d9f7be',
  '#ffd8bf',
  '#ffe7ba',
  '#efe1ff',
  '#bfbfbf',
  '#8c8c8c',
  '#5c5c5c',
  '#7aa2ff',
  '#69c0ff',
  '#4ca986',
  '#d46b08',
  '#d48806',
  '#9254de',
  '#8c8c8c',
  '#595959',
  '#2f54eb',
  '#1d5d90',
  '#245b47',
  '#874d00',
  '#613400',
  '#391085',
  '#434343',
  '#262626',
  '#10239e',
  '#0f3b66',
  '#123c2f',
  '#612500',
  '#381e00',
  '#22075e',
]

let recentColors: string[] = []

function normalizeColor(value: string | null): string | null {
  return value?.trim().toLowerCase() ?? null
}

function rememberColor(color: string) {
  const normalized = normalizeColor(color)

  if (!normalized) {
    return
  }

  recentColors = [normalized, ...recentColors.filter((item) => item !== normalized)].slice(0, RECENT_COLOR_LIMIT)
}

export function FontColor(editor: Editor) {
  const format = getSelectionFormat(editor)
  const currentColor = normalizeColor(format.color) ?? DEFAULT_TEXT_COLOR
  const [open, setOpen] = React.useState(false)
  const presets = [
    ...(recentColors.length > 0 ? [{ label: '最近使用', colors: recentColors }] : []),
    { label: '标准色', colors: colorPalette },
  ]

  const applyColor = (color: string) => {
    rememberColor(color)
    editor.chain().focus().setColor(color).run()
    setOpen(false)
  }

  const resetColor = () => {
    editor.chain().focus().unsetColor().run()
    setOpen(false)
  }

  return (
    <ColorPicker
      trigger="click"
      open={open}
      onOpenChange={setOpen}
      value={currentColor}
      format="hex"
      showText={false}
      disabledAlpha
      allowClear
      placement="bottomLeft"
      presets={presets}
      onChangeComplete={(value) => applyColor(value.toHexString())}
      onClear={resetColor}
      panelRender={(panel) => (
        <div className="w-[258px] p-1">
          <button
            type="button"
            className="mb-3 w-full rounded border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
            onClick={resetColor}
          >
            默认颜色
          </button>
          {panel}
        </div>
      )}
    >
      <ToolbarButton
        title="字体颜色"
        icon={
          <div className="flex items-end gap-1">
            <span className="text-[15px] leading-none font-semibold text-gray-700">A</span>
            <span className="mb-[2px] h-[2px] w-3 rounded" style={{ backgroundColor: currentColor }} />
          </div>
        }
      />
    </ColorPicker>
  )
}
