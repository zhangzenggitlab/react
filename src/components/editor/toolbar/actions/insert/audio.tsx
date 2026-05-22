import React from 'react'
import { Input, Popover } from 'antd'

import type { Editor } from '@/components/editor/core/editor'
import { audio } from '@/components/editor/svg'

import { ToolbarButton } from '../start/toolbar-button'

function insertAudio(editor: Editor, src: string): boolean {
  const audioSrc = src.trim()
  if (!audioSrc) {
    return false
  }

  return editor
    .chain()
    .focus()
    .insertContent({
      type: 'audio',
      attrs: {
        src: audioSrc,
        controls: true,
        preload: 'metadata',
      },
    })
    .run()
}

export function InsertAudio(editor: Editor) {
  const [open, setOpen] = React.useState(false)
  const [src, setSrc] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)

  const resetDraft = React.useCallback(() => {
    setSrc('')
    setError(null)
  }, [])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      resetDraft()
    }
  }

  const handleApply = () => {
    const ok = insertAudio(editor, src)
    if (!ok) {
      setError('请输入有效的音频地址')
      return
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
        <div className="w-72 space-y-3">
          <Input
            size="small"
            placeholder="音频地址（https://...）"
            value={src}
            onChange={(event) => {
              setSrc(event.target.value)
              if (error) {
                setError(null)
              }
            }}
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
              插入音频
            </button>
          </div>
        </div>
      }
    >
      <ToolbarButton
        className="h-auto min-h-[52px] w-[52px] flex-col gap-1 rounded-md border border-transparent px-1.5 py-1 text-gray-700 hover:border-gray-200 hover:bg-gray-50"
        title="音频"
      >
        <img src={audio.default} alt="audio" className="h-5 w-5 object-contain" />
        <span className="text-[11px] font-medium leading-none">音频</span>
      </ToolbarButton>
    </Popover>
  )
}
