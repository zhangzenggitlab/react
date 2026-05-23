import React from 'react'
import { Input, InputNumber, Popover } from 'antd'

import type { Editor } from '@/components/editor/core/editor'
import { video } from '@/components/editor/svg'

import { ToolbarButton } from '../start/toolbar-button'

function insertVideo(editor: Editor, src: string, width: number | null, height: number | null): boolean {
  const videoSrc = src.trim()
  if (!videoSrc) {
    return false
  }

  return editor
    .chain()
    .focus()
    .insertContent({
      type: 'video',
      attrs: {
        src: videoSrc,
        controls: true,
        width: width && width > 0 ? Math.round(width) : undefined,
        height: height && height > 0 ? Math.round(height) : undefined,
      },
    })
    .run()
}

export function InsertVideo(editor: Editor) {
  const [open, setOpen] = React.useState(false)
  const [src, setSrc] = React.useState('')
  const [width, setWidth] = React.useState<number | null>(640)
  const [height, setHeight] = React.useState<number | null>(360)
  const [error, setError] = React.useState<string | null>(null)

  const resetDraft = React.useCallback(() => {
    setSrc('')
    setWidth(640)
    setHeight(360)
    setError(null)
  }, [])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      resetDraft()
    }
  }

  const handleApply = () => {
    const ok = insertVideo(editor, src, width, height)
    if (!ok) {
      setError('请输入有效的视频地址')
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
        <div className="w-72 space-y-3 flex flex-col gap-2">
          <Input
            size="small"
            placeholder="视频地址（https://...）"
            value={src}
            onChange={(event) => {
              setSrc(event.target.value)
              if (error) {
                setError(null)
              }
            }}
          />
          <div className="grid grid-cols-2 gap-3">
            <InputNumber
              size="small"
              min={1}
              value={width}
              placeholder="宽度(px)"
              style={{ width: '100%' }}
              onChange={(value) => setWidth(value ?? null)}
            />
            <InputNumber
              size="small"
              min={1}
              value={height}
              placeholder="高度(px)"
              style={{ width: '100%' }}
              onChange={(value) => setHeight(value ?? null)}
            />
          </div>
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
              插入视频
            </button>
          </div>
        </div>
      }
    >
      <ToolbarButton
        icon={<img src={video.default} alt="video" className="w-4 h-4" />}
        title="视频"
      />
    </Popover>
  )
}
