import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Underline(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.underline}
      icon={editorToolbarIcons.underline}
      title="下划线"
      onClick={() => editor.chain().focus().toggleUnderline().run()}
    />
  )
}
