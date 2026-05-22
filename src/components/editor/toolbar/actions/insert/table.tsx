import React from 'react'
import { Checkbox, InputNumber, Popover } from 'antd'

import type { Editor } from '@/components/editor/core/editor'
import { table } from '@/components/editor/svg'

import { ToolbarButton } from '../start/toolbar-button'

function insertTable(editor: Editor, rows: number, cols: number, withHeaderRow: boolean): boolean {
  if (!Number.isFinite(rows) || !Number.isFinite(cols) || rows < 1 || cols < 1) {
    return false
  }

  return editor
    .chain()
    .focus()
    .insertTable({
      rows: Math.round(rows),
      cols: Math.round(cols),
      withHeaderRow,
    })
    .run()
}

export function InsertTable(editor: Editor) {
  const isTableActive = editor.isActive('table')
  const [open, setOpen] = React.useState(false)
  const [rows, setRows] = React.useState<number>(3)
  const [cols, setCols] = React.useState<number>(3)
  const [withHeaderRow, setWithHeaderRow] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const resetDraft = React.useCallback(() => {
    setRows(3)
    setCols(3)
    setWithHeaderRow(true)
    setError(null)
  }, [])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      resetDraft()
    }
  }

  const handleInsertTable = () => {
    const ok = insertTable(editor, rows, cols, withHeaderRow)
    if (!ok) {
      setError('请输入有效的行列数量')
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
          <div className="grid grid-cols-2 gap-3">
            <InputNumber
              size="small"
              min={1}
              max={20}
              value={rows}
              placeholder="行数"
              style={{ width: '100%' }}
              onChange={(value) => {
                setRows((value as number) ?? 1)
                if (error) {
                  setError(null)
                }
              }}
            />
            <InputNumber
              size="small"
              min={1}
              max={12}
              value={cols}
              placeholder="列数"
              style={{ width: '100%' }}
              onChange={(value) => {
                setCols((value as number) ?? 1)
                if (error) {
                  setError(null)
                }
              }}
            />
          </div>

          <Checkbox checked={withHeaderRow} onChange={(event) => setWithHeaderRow(event.target.checked)}>
            首行作为表头
          </Checkbox>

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
              onClick={handleInsertTable}
            >
              插入表格
            </button>
          </div>

          {isTableActive ? (
            <div className="pt-2 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600"
                  onClick={() => editor.chain().focus().addRowAfter().run()}
                >
                  新增行
                </button>
                <button
                  type="button"
                  className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-blue-300 hover:text-blue-600"
                  onClick={() => editor.chain().focus().addColumnAfter().run()}
                >
                  新增列
                </button>
                <button
                  type="button"
                  className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-red-300 hover:text-red-500"
                  onClick={() => editor.chain().focus().deleteRow().run()}
                >
                  删除行
                </button>
                <button
                  type="button"
                  className="rounded border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-red-300 hover:text-red-500"
                  onClick={() => editor.chain().focus().deleteColumn().run()}
                >
                  删除列
                </button>
              </div>
              <button
                type="button"
                className="mt-2 w-full rounded border border-red-200 px-2 py-1 text-xs text-red-500 hover:bg-red-50"
                onClick={() => {
                  editor.chain().focus().deleteTable().run()
                  setOpen(false)
                }}
              >
                删除当前表格
              </button>
            </div>
          ) : null}
        </div>
      }
    >
      <ToolbarButton
        active={isTableActive}
        icon={<img src={table.default} alt="table" className="w-4 h-4" />}
        title="表格"
      />
    </Popover>
  )
}
