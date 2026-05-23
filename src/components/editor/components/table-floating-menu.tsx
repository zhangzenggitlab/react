import React from 'react'
import { Popover } from 'antd'

import type { Editor } from '../core/editor'

interface TableFloatingMenuProps {
  editor: Editor
  containerRef: React.RefObject<HTMLDivElement | null>
}

interface MenuPosition {
  visible: boolean
  top: number
  left: number
}

interface MenuAction {
  key: string
  label: string
  run: () => void
  canRun: boolean
}

function resolveTableElement(editor: Editor): HTMLTableElement | null {
  if (!editor.isActive('table')) {
    return null
  }

  const selectionFrom = editor.state.selection.from
  const domAtPos = editor.view.domAtPos(selectionFrom)

  if (domAtPos.node instanceof HTMLElement) {
    return domAtPos.node.closest('table')
  }

  if (domAtPos.node.parentElement) {
    return domAtPos.node.parentElement.closest('table')
  }

  return null
}

export function TableFloatingMenu({ editor, containerRef }: TableFloatingMenuProps) {
  const [position, setPosition] = React.useState<MenuPosition>({
    visible: false,
    top: 0,
    left: 0,
  })

  const updatePosition = React.useCallback(() => {
    const containerElement = containerRef.current
    const tableElement = resolveTableElement(editor)

    if (!containerElement || !tableElement) {
      setPosition((prev) => (prev.visible ? { ...prev, visible: false } : prev))
      return
    }

    const containerRect = containerElement.getBoundingClientRect()
    const tableRect = tableElement.getBoundingClientRect()
    const toolbarHeight = 36
    const offset = 8
    const maxLeft = Math.max(8, containerRect.width - 350)
    const left = Math.max(8, Math.min(tableRect.left - containerRect.left, maxLeft))
    const topAbove = tableRect.top - containerRect.top - toolbarHeight - offset
    const topBelow = tableRect.bottom - containerRect.top + offset
    const top = topAbove >= 8 ? topAbove : topBelow

    setPosition({
      visible: true,
      top,
      left,
    })
  }, [containerRef, editor])

  React.useEffect(() => {
    const handleScrollOrResize = () => updatePosition()
    const handleBlur = () => {
      setPosition((prev) => (prev.visible ? { ...prev, visible: false } : prev))
    }

    editor.on('selectionUpdate', updatePosition)
    editor.on('transaction', updatePosition)
    editor.on('focus', updatePosition)
    editor.on('blur', handleBlur)

    window.addEventListener('resize', handleScrollOrResize)
    window.addEventListener('scroll', handleScrollOrResize, true)

    updatePosition()

    return () => {
      editor.off('selectionUpdate', updatePosition)
      editor.off('transaction', updatePosition)
      editor.off('focus', updatePosition)
      editor.off('blur', handleBlur)
      window.removeEventListener('resize', handleScrollOrResize)
      window.removeEventListener('scroll', handleScrollOrResize, true)
    }
  }, [editor, updatePosition])

  if (!position.visible) {
    return null
  }

  const baseButtonClassName =
    'table-floating-menu-btn disabled:cursor-not-allowed disabled:opacity-40'
  const dangerButtonClassName = `${baseButtonClassName} table-floating-menu-btn-danger`
  const canAddColumnBefore = editor.can().chain().focus().addColumnBefore().run()
  const canAddColumnAfter = editor.can().chain().focus().addColumnAfter().run()
  const canDeleteColumn = editor.can().chain().focus().deleteColumn().run()
  const canToggleHeaderColumn = editor.can().chain().focus().toggleHeaderColumn().run()
  const canAddRowBefore = editor.can().chain().focus().addRowBefore().run()
  const canAddRowAfter = editor.can().chain().focus().addRowAfter().run()
  const canDeleteRow = editor.can().chain().focus().deleteRow().run()
  const canToggleHeaderRow = editor.can().chain().focus().toggleHeaderRow().run()
  const canToggleHeaderCell = editor.can().chain().focus().toggleHeaderCell().run()
  const canMergeCells = editor.can().chain().focus().mergeCells().run()
  const canSplitCell = editor.can().chain().focus().splitCell().run()
  const canDeleteTable = editor.can().chain().focus().deleteTable().run()
  const isHeaderCellActive = editor.isActive('tableHeader')

  const columnActions: MenuAction[] = [
    {
      key: 'add-column-before',
      label: '前插列',
      canRun: canAddColumnBefore,
      run: () => editor.chain().focus().addColumnBefore().run(),
    },
    {
      key: 'add-column-after',
      label: '后插列',
      canRun: canAddColumnAfter,
      run: () => editor.chain().focus().addColumnAfter().run(),
    },
    {
      key: 'delete-column',
      label: '删除列',
      canRun: canDeleteColumn,
      run: () => editor.chain().focus().deleteColumn().run(),
    },
    {
      key: 'toggle-header-column',
      label: '切换表头列',
      canRun: canToggleHeaderColumn,
      run: () => editor.chain().focus().toggleHeaderColumn().run(),
    },
  ]

  const rowActions: MenuAction[] = [
    {
      key: 'add-row-before',
      label: '上插行',
      canRun: canAddRowBefore,
      run: () => editor.chain().focus().addRowBefore().run(),
    },
    {
      key: 'add-row-after',
      label: '下插行',
      canRun: canAddRowAfter,
      run: () => editor.chain().focus().addRowAfter().run(),
    },
    {
      key: 'delete-row',
      label: '删除行',
      canRun: canDeleteRow,
      run: () => editor.chain().focus().deleteRow().run(),
    },
    {
      key: 'toggle-header-row',
      label: '切换表头行',
      canRun: canToggleHeaderRow,
      run: () => editor.chain().focus().toggleHeaderRow().run(),
    },
  ]

  const renderMenu = (actions: MenuAction[]) => (
    <div className="table-floating-menu-panel">
      {actions.map((action) => (
        <button
          key={action.key}
          type="button"
          className="table-floating-menu-panel-item"
          disabled={!action.canRun}
          onClick={action.run}
        >
          {action.label}
        </button>
      ))}
    </div>
  )

  return (
    <div
      className="table-floating-menu"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
      onMouseDown={(event) => event.preventDefault()}
    >
      <div className="table-floating-menu-split">
        <button
          type="button"
          className={baseButtonClassName}
          title="后插列"
          disabled={!canAddColumnAfter}
          onClick={() => editor.chain().focus().addColumnAfter().run()}
        >
          <span className="table-floating-menu-icon">▦</span>
          列
        </button>
        <Popover trigger="click" placement="bottomLeft" content={renderMenu(columnActions)}>
          <button type="button" className="table-floating-menu-split-caret" title="列操作">
            ▾
          </button>
        </Popover>
      </div>

      <div className="table-floating-menu-split">
        <button
          type="button"
          className={baseButtonClassName}
          title="下插行"
          disabled={!canAddRowAfter}
          onClick={() => editor.chain().focus().addRowAfter().run()}
        >
          <span className="table-floating-menu-icon">☰</span>
          行
        </button>
        <Popover trigger="click" placement="bottomLeft" content={renderMenu(rowActions)}>
          <button type="button" className="table-floating-menu-split-caret" title="行操作">
            ▾
          </button>
        </Popover>
      </div>

      <div className="table-floating-menu-divider" />

      <button
        type="button"
        className={`${baseButtonClassName}${isHeaderCellActive ? ' table-floating-menu-btn-active' : ''}`}
        disabled={!canToggleHeaderCell}
        onClick={() => editor.chain().focus().toggleHeaderCell().run()}
      >
        <span className="table-floating-menu-icon">H</span>
        表头格
      </button>

      <button
        type="button"
        className={baseButtonClassName}
        disabled={!canMergeCells}
        onClick={() => editor.chain().focus().mergeCells().run()}
      >
        <span className="table-floating-menu-icon">⇄</span>
        合并
      </button>

      <button
        type="button"
        className={baseButtonClassName}
        disabled={!canSplitCell}
        onClick={() => editor.chain().focus().splitCell().run()}
      >
        <span className="table-floating-menu-icon">⊟</span>
        拆分
      </button>

      <div className="table-floating-menu-divider" />

      <button
        type="button"
        className={`${baseButtonClassName}${isHeaderCellActive ? ' table-floating-menu-btn-active' : ''}`}
        disabled={!canToggleHeaderRow}
        onClick={() => editor.chain().focus().toggleHeaderRow().run()}
      >
        <span className="table-floating-menu-icon">H</span>
        表头行
      </button>

      <button
        type="button"
        className={dangerButtonClassName}
        disabled={!canDeleteTable}
        onClick={() => editor.chain().focus().deleteTable().run()}
      >
        删除表格
      </button>
    </div>
  )
}
