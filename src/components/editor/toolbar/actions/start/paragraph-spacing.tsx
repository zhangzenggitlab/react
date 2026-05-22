import React from 'react'
import { InputNumber, Popover } from 'antd'

import { getSelectionFormat } from '@/components/editor/core'
import type { Editor } from '@/components/editor/core/editor'
import { paragraphSpacing } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

const DEFAULT_PARAGRAPH_SPACING = 0
const MIN_PARAGRAPH_SPACING = 0
const MAX_PARAGRAPH_SPACING = 96

function parseParagraphSpacing(value: string | null): number {
  if (!value) {
    return DEFAULT_PARAGRAPH_SPACING
  }

  const parsed = Number.parseFloat(value)
  if (Number.isNaN(parsed)) {
    return DEFAULT_PARAGRAPH_SPACING
  }

  return parsed
}

export function ParagraphSpacing(editor: Editor) {
  const format = getSelectionFormat(editor)
  const value = parseParagraphSpacing(format.paragraphSpacing)
  const [open, setOpen] = React.useState(false)
  const [draftValue, setDraftValue] = React.useState<number>(value)

  const applyParagraphSpacing = (nextValue: number | null) => {
    if (nextValue === null || nextValue === DEFAULT_PARAGRAPH_SPACING) {
      editor.chain().focus().unsetParagraphSpacing().run()
      setOpen(false)
      return
    }

    const normalized = Math.min(MAX_PARAGRAPH_SPACING, Math.max(MIN_PARAGRAPH_SPACING, nextValue))
    editor.chain().focus().setParagraphSpacing(`${normalized}px`).run()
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
          <div className="mb-2 text-xs text-gray-500">段落上下间距</div>
          <InputNumber
            autoFocus
            size="small"
            min={MIN_PARAGRAPH_SPACING}
            max={MAX_PARAGRAPH_SPACING}
            step={1}
            precision={0}
            value={draftValue}
            addonAfter="px"
            style={{ width: '100%' }}
            placeholder="请输入间距"
            onChange={(nextValue) => setDraftValue(nextValue ?? value)}
            onPressEnter={() => applyParagraphSpacing(draftValue)}
          />
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600"
              onClick={() => applyParagraphSpacing(null)}
            >
              重置
            </button>
            <button
              type="button"
              className="rounded bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600"
              onClick={() => applyParagraphSpacing(draftValue)}
            >
              确定
            </button>
          </div>
        </div>
      }
    >
      <ToolbarButton
        active={Boolean(format.paragraphSpacing)}
        title="段落上下间距"
        icon={<img src={paragraphSpacing.default} alt="paragraph-spacing" className="w-4 h-4" />}
      />
    </Popover>
  )
}
