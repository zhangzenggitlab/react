import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Italic(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.italic}
      icon={editorToolbarIcons.italic}
      title="斜体"
      onClick={() => editor.chain().focus().toggleItalic().run()}
    />
  )
}
