import React from 'react'
import { Input, InputNumber, Popover } from 'antd'

import type { Editor } from '@/components/editor/core/editor'
import { image } from '@/components/editor/svg'

import { ToolbarButton } from '../start/toolbar-button'

type InsertMode = 'url' | 'upload'

interface ImageAttrs {
  src?: string
  alt?: string
  width?: string | number
  height?: string | number
}

interface InsertImageAttrs {
  src: string
  alt?: string
  width?: number
  height?: number
}

function parseDimension(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value > 0 ? value : null
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number.parseFloat(value)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null
  }
  return null
}

function buildImageAttrs(src: string, alt: string, width: number | null, height: number | null): InsertImageAttrs {
  return {
    src,
    alt: alt.trim() || undefined,
    width: width && width > 0 ? Math.round(width) : undefined,
    height: height && height > 0 ? Math.round(height) : undefined,
  }
}

function insertImage(editor: Editor, src: string, alt: string, width: number | null, height: number | null): boolean {
  const imageSrc = src.trim()
  if (!imageSrc) {
    return false
  }

  return editor
    .chain()
    .focus()
    .setImage(buildImageAttrs(imageSrc, alt, width, height))
    .run()
}

function updateImage(editor: Editor, src: string, alt: string, width: number | null, height: number | null): boolean {
  const imageSrc = src.trim()
  if (!imageSrc) {
    return false
  }

  return editor
    .chain()
    .focus()
    .updateAttributes('image', buildImageAttrs(imageSrc, alt, width, height))
    .run()
}

export function Image(editor: Editor) {
  const isImageActive = editor.isActive('image')
  const activeImageAttrs = editor.getAttributes('image') as ImageAttrs

  const [open, setOpen] = React.useState(false)
  const [mode, setMode] = React.useState<InsertMode>('url')
  const [src, setSrc] = React.useState('')
  const [alt, setAlt] = React.useState('')
  const [width, setWidth] = React.useState<number | null>(null)
  const [height, setHeight] = React.useState<number | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const fileInputRef = React.useRef<HTMLInputElement | null>(null)

  const resetDraft = React.useCallback(() => {
    setSrc('')
    setAlt('')
    setWidth(null)
    setHeight(null)
    setError(null)
    setMode('url')
  }, [])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (nextOpen) {
      if (isImageActive) {
        setSrc(activeImageAttrs.src ?? '')
        setAlt(activeImageAttrs.alt ?? '')
        setWidth(parseDimension(activeImageAttrs.width))
        setHeight(parseDimension(activeImageAttrs.height))
      } else {
        resetDraft()
      }
      setError(null)
      return
    }

    resetDraft()
  }

  const applyImage = () => {
    const ok = isImageActive
      ? updateImage(editor, src, alt, width, height)
      : insertImage(editor, src, alt, width, height)
    if (!ok) {
      setError('请输入有效的图片地址')
      return
    }

    setOpen(false)
    resetDraft()
  }

  const handlePickLocalFile = () => {
    setMode('upload')
    fileInputRef.current?.click()
  }

  const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      if (typeof result !== 'string' || !result.startsWith('data:')) {
        setError('图片读取失败，请重新选择')
        return
      }

      setSrc(result)
      setMode('upload')
      setError(null)
    }
    reader.onerror = () => {
      setError('图片读取失败，请重新选择')
    }
    reader.readAsDataURL(file)

    event.target.value = ''
  }

  const handleRemoveImage = () => {
    if (!isImageActive) {
      return
    }
    editor.chain().focus().deleteSelection().run()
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
        <div className="w-72 ">
          <div className="mb-3 flex rounded border border-gray-200 p-0.5">
            <button
              type="button"
              className={`flex-1 rounded px-2 py-1 text-xs ${mode === 'url' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              onClick={() => setMode('url')}
            >
              链接
            </button>
            <button
              type="button"
              className={`flex-1 rounded px-2 py-1 text-xs ${mode === 'upload' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              onClick={handlePickLocalFile}
            >
              本地上传
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </div>

          <div className="space-y-3 mt-2  gap-2 flex  flex-col">
            <Input
              size="small"
              placeholder="图片地址（https:// 或 data:image）"
              value={src}
              onChange={(event) => {
                setSrc(event.target.value)
                setMode('url')
                if (error) {
                  setError(null)
                }
              }}
            />
            <Input
              size="small"
              placeholder="替代文本（可选）"
              value={alt}
              onChange={(event) => setAlt(event.target.value)}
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
          </div>

          {error ? <div className="mt-3 text-xs text-red-500">{error}</div> : null}

          <div className="mt-4 flex justify-end gap-2 ">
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
              onClick={applyImage}
            >
              {isImageActive ? '更新图片' : '插入图片'}
            </button>
          </div>

          {isImageActive ? (
            <button
              type="button"
              className="mt-3 w-full rounded border border-red-200 px-2 py-1 text-xs text-red-500 hover:bg-red-50"
              onClick={handleRemoveImage}
            >
              删除当前图片
            </button>
          ) : null}
        </div>
      }
    >
      <ToolbarButton
        active={isImageActive}
        className="h-auto min-h-[52px] w-[52px] flex-col gap-1 rounded-md border border-transparent px-1.5 py-1 text-gray-700 hover:border-gray-200 hover:bg-gray-50"
        title="图片"
      >
        <img src={image.default} alt="image" className="h-5 w-5 object-contain" />
        <span className="text-[11px] font-medium leading-none">图片</span>
      </ToolbarButton>
    </Popover>
  )
}
