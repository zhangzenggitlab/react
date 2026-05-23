import React from 'react'
import { InputNumber, Popover } from 'antd'

import { getSelectionFormat } from '@/components/editor/core'
import type { Editor } from '@/components/editor/core/editor'
import { lineHeight } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

const DEFAULT_LINE_HEIGHT = 1.5
const MIN_LINE_HEIGHT = 0.8
const MAX_LINE_HEIGHT = 4

function parseLineHeight(value: string | null): number {
  if (!value) {
    return DEFAULT_LINE_HEIGHT
  }

  const parsed = Number.parseFloat(value)
  if (Number.isNaN(parsed)) {
    return DEFAULT_LINE_HEIGHT
  }

  return parsed
}

export function LineHeight(editor: Editor) {
  const format = getSelectionFormat(editor)
  const value = parseLineHeight(format.lineHeight)
  const [open, setOpen] = React.useState(false)
  const [draftValue, setDraftValue] = React.useState<number>(value)

  const applyLineHeight = (nextValue: number | null) => {
    if (nextValue === null) {
      editor.chain().focus().unsetLineHeight().run()
      setOpen(false)
      return
    }

    const normalized = Math.min(MAX_LINE_HEIGHT, Math.max(MIN_LINE_HEIGHT, nextValue))
    editor.chain().focus().setLineHeight(normalized.toString()).run()
    setOpen(false)
  }

  return (
    <Popover
      trigger="click"
      open={open}
      placement="bottomLeft"
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (nextOpen) {
          setDraftValue(value)
        }
      }}
      content={
        <div className="w-44">
          <div className="mb-2 text-xs text-gray-500">字体上下间距</div>
          <InputNumber
            autoFocus
            size="small"
            min={MIN_LINE_HEIGHT}
            max={MAX_LINE_HEIGHT}
            step={0.1}
            precision={1}
            value={draftValue}
            style={{ width: '100%' }}
            placeholder="请输入行距"
            onChange={(nextValue) => setDraftValue(nextValue ?? value)}
            onPressEnter={() => applyLineHeight(draftValue)}
          />
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600"
              onClick={() => applyLineHeight(null)}
            >
              重置
            </button>
            <button
              type="button"
              className="rounded bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600"
              onClick={() => applyLineHeight(draftValue)}
            >
              确定
            </button>
          </div>
        </div>
      }
    >
      <ToolbarButton
        active={Boolean(format.lineHeight)}
        title="字体上下间距"
        icon={<img src={lineHeight.default} alt="line-height" className="w-4 h-4" />}
      />
    </Popover>
  )
}
