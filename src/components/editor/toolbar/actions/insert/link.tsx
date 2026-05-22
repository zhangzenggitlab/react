import React from 'react'
import { Input, Popover } from 'antd'

import type { Editor } from '@/components/editor/core/editor'
import { link } from '@/components/editor/svg'

import { ToolbarButton } from '../start/toolbar-button'

function normalizeHref(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) {
    return ''
  }
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed) || /^tel:/i.test(trimmed)) {
    return trimmed
  }
  return `https://${trimmed}`
}

export function InsertLink(editor: Editor) {
  const [open, setOpen] = React.useState(false)
  const [href, setHref] = React.useState('')
  const [label, setLabel] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)

  const resetDraft = React.useCallback(() => {
    setHref('')
    setLabel('')
    setError(null)
  }, [])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      resetDraft()
    }
  }

  const handleApply = () => {
    const normalizedHref = normalizeHref(href)
    if (!normalizedHref) {
      setError('请输入有效链接')
      return
    }

    const text = label.trim()
    const hasSelection = !editor.state.selection.empty
    if (hasSelection && !text) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: normalizedHref }).run()
    } else {
      editor
        .chain()
        .focus()
        .insertContent({
          type: 'text',
          text: text || normalizedHref,
          marks: [{ type: 'link', attrs: { href: normalizedHref } }],
        })
        .run()
    }

    setOpen(false)
    resetDraft()
  }

  return (
    <Popover
      trigger="click"
      open={open}
      placement="bottomLeft"
      onOpenChange={handleOpenChange}
      content={
        <div className="w-72 space-y-3 gap-2 flex flex-col">
          <Input
            size="small"
            placeholder="链接地址（https://example.com）"
            value={href}
            onChange={(event) => {
              setHref(event.target.value)
              if (error) {
                setError(null)
              }
            }}
          />
          <Input
            size="small"
            placeholder="显示文字（可选）"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
          {error ? <div className="text-xs text-red-500">{error}</div> : null}
          <div className="pt-1 flex justify-end gap-2">
            <button
              type="button"
              className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600"
              onClick={() => handleOpenChange(false)}
            >
              取消
            </button>
            <button
              type="button"
              className="rounded bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600"
              onClick={handleApply}
            >
              插入链接
            </button>
          </div>
        </div>
      }
    >
      <ToolbarButton
        className="h-auto min-h-[52px] w-[52px] flex-col gap-1 rounded-md border border-transparent px-1.5 py-1 text-gray-700 hover:border-gray-200 hover:bg-gray-50"
        title="链接"
      >
        <img src={link.default} alt="link" className="h-5 w-5 object-contain" />
        <span className="text-[11px] font-medium leading-none">链接</span>
      </ToolbarButton>
    </Popover>
  )
}
