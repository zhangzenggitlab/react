import React from 'react'

import { getSelectionFormat, type SelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'

import { ToolbarButton } from './toolbar-button'

function applyCopiedFormat(editor: Editor, format: SelectionFormat) {
  const chain = editor.chain().focus()

  if (format.headingLevel) {
    chain.setHeading({ level: format.headingLevel })
  } else {
    chain.setParagraph()
  }

  if (format.textAlign) {
    chain.setTextAlign(format.textAlign)
  } else {
    chain.setTextAlign('left')
  }

  if (format.lineHeight) {
    chain.setLineHeight(format.lineHeight)
  } else {
    chain.unsetLineHeight()
  }

  if (format.paragraphSpacing) {
    chain.setParagraphSpacing(format.paragraphSpacing)
  } else {
    chain.unsetParagraphSpacing()
  }

  if (format.bold) {
    chain.setBold()
  } else {
    chain.unsetBold()
  }

  if (format.italic) {
    chain.setItalic()
  } else {
    chain.unsetItalic()
  }

  if (format.strike) {
    chain.setStrike()
  } else {
    chain.unsetStrike()
  }

  if (format.code) {
    chain.setCode()
  } else {
    chain.unsetCode()
  }

  if (format.underline) {
    chain.setUnderline()
  } else {
    chain.unsetUnderline()
  }

  if (format.highlight) {
    chain.setHighlight({ color: format.highlightColor ?? '#fef08a' })
  } else {
    chain.unsetHighlight()
  }

  if (format.fontFamily) {
    chain.setFontFamily(format.fontFamily)
  } else {
    chain.unsetFontFamily()
  }

  if (format.fontSize) {
    chain.setFontSize(format.fontSize)
  } else {
    chain.unsetFontSize()
  }

  if (format.color) {
    chain.setColor(format.color)
  } else {
    chain.unsetColor()
  }

  chain.unsetSubscript().unsetSuperscript()
  if (format.subscript) {
    chain.setSubscript()
  }
  if (format.superscript) {
    chain.setSuperscript()
  }

  if (format.link.href) {
    chain.extendMarkRange('link').setLink({ href: format.link.href })
  } else {
    chain.unsetLink()
  }

  chain.run()
}

function FormatPainterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 5h11l2 3H3z" />
      <path d="M8 8v5" />
      <path d="M12 8v5" />
      <path d="M7 13h6" />
      <path d="M10 13v6" />
    </svg>
  )
}

export function FormatPainter(editor: Editor) {
  const [mode, setMode] = React.useState<'off' | 'locked'>('off')
  const [copiedFormat, setCopiedFormat] = React.useState<SelectionFormat | null>(null)
  const applyingRef = React.useRef(false)
  const lastAppliedRangeRef = React.useRef<{ from: number; to: number } | null>(null)

  React.useEffect(() => {
    if (mode === 'off' || !copiedFormat) {
      return
    }

    const editorRoot = editor.view.dom as HTMLElement
    const applyOnSelectionCommit = () => {
      if (applyingRef.current || editor.state.selection.empty) {
        return
      }

      const nextRange = {
        from: editor.state.selection.from,
        to: editor.state.selection.to,
      }
      const lastRange = lastAppliedRangeRef.current
      if (lastRange && lastRange.from === nextRange.from && lastRange.to === nextRange.to) {
        return
      }

      applyingRef.current = true
      applyCopiedFormat(editor, copiedFormat)
      applyingRef.current = false
      lastAppliedRangeRef.current = nextRange
    }

    editorRoot.addEventListener('mouseup', applyOnSelectionCommit, true)
    editorRoot.addEventListener('touchend', applyOnSelectionCommit, true)
    editorRoot.addEventListener('keyup', applyOnSelectionCommit, true)

    return () => {
      editorRoot.removeEventListener('mouseup', applyOnSelectionCommit, true)
      editorRoot.removeEventListener('touchend', applyOnSelectionCommit, true)
      editorRoot.removeEventListener('keyup', applyOnSelectionCommit, true)
    }
  }, [copiedFormat, editor, mode])

  const stopPainter = React.useCallback(() => {
    setMode('off')
    lastAppliedRangeRef.current = null
  }, [])

  const startPainter = React.useCallback(() => {
    const selection = editor.state.selection
    lastAppliedRangeRef.current = selection.empty
      ? null
      : {
          from: selection.from,
          to: selection.to,
        }
    setCopiedFormat(getSelectionFormat(editor))
    setMode('locked')
  }, [editor])

  return (
    <ToolbarButton
      active={mode !== 'off'}
      icon={<FormatPainterIcon />}
      title={mode === 'locked' ? '格式刷（连续模式）' : '格式刷'}
      onClick={() => {
        if (mode === 'locked') {
          stopPainter()
          return
        }
        startPainter()
      }}
    />
  )
}
