import React from 'react'
import type { JSONContent } from '@tiptap/core'
import { message, Popover } from 'antd'

import type { Editor } from '@/components/editor/core/editor'

import { ToolbarButton } from '../start/toolbar-button'

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

function buildHtmlDocument(bodyHtml: string) {
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>editor-export</title>
  </head>
  <body>
${bodyHtml}
  </body>
</html>`
}

async function readTextFile(file: File) {
  return file.text()
}

export function DocumentTransfer(editor: Editor) {
  const [open, setOpen] = React.useState(false)
  const [messageApi, contextHolder] = message.useMessage()
  const htmlInputRef = React.useRef<HTMLInputElement | null>(null)
  const jsonInputRef = React.useRef<HTMLInputElement | null>(null)

  const handleExportHtml = () => {
    const html = editor.getHTML()
    const document = buildHtmlDocument(html)
    downloadFile(document, `editor-content-${Date.now()}.html`, 'text/html;charset=utf-8')
    messageApi.success('已导出 HTML')
    setOpen(false)
  }

  const handleExportJson = () => {
    const json = editor.getJSON()
    downloadFile(JSON.stringify(json, null, 2), `editor-content-${Date.now()}.json`, 'application/json;charset=utf-8')
    messageApi.success('已导出 JSON')
    setOpen(false)
  }

  const handleImportHtml: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const html = await readTextFile(file)
      if (!html.trim()) {
        messageApi.warning('HTML 文件为空')
        return
      }
      editor.commands.setContent(html)
      messageApi.success('HTML 已导入')
      setOpen(false)
    } catch {
      messageApi.error('HTML 导入失败，请重试')
    }
  }

  const handleImportJson: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const text = await readTextFile(file)
      const json = JSON.parse(text) as JSONContent
      editor.commands.setContent(json)
      messageApi.success('JSON 已导入')
      setOpen(false)
    } catch {
      messageApi.error('JSON 导入失败，请确认文件格式正确')
    }
  }

  return (
    <>
      {contextHolder}
      <Popover
        trigger="click"
        open={open}
        placement="bottomLeft"
        onOpenChange={setOpen}
        content={
          <div className="w-56 space-y-2">
            <div className="text-xs text-gray-500">导出</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:border-blue-300 hover:text-blue-600"
                onClick={handleExportHtml}
              >
                HTML
              </button>
              <button
                type="button"
                className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:border-blue-300 hover:text-blue-600"
                onClick={handleExportJson}
              >
                JSON
              </button>
            </div>

            <div className="pt-1 text-xs text-gray-500">导入</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:border-blue-300 hover:text-blue-600"
                onClick={() => htmlInputRef.current?.click()}
              >
                HTML
              </button>
              <button
                type="button"
                className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:border-blue-300 hover:text-blue-600"
                onClick={() => jsonInputRef.current?.click()}
              >
                JSON
              </button>
            </div>
            <input
              ref={htmlInputRef}
              type="file"
              accept=".html,.htm,.txt,text/html"
              className="hidden"
              onChange={handleImportHtml}
            />
            <input ref={jsonInputRef} type="file" accept=".json,application/json" className="hidden" onChange={handleImportJson} />
          </div>
        }
      >
        <ToolbarButton
          title="导入 / 导出"
          icon={
            <span className="inline-flex items-center gap-1 text-xs">
              <span aria-hidden="true">⇅</span>
              <span>文档</span>
            </span>
          }
        />
      </Popover>
    </>
  )
}
