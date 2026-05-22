import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Bold(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.bold}
      icon={editorToolbarIcons.bold}
      title="加粗"
      onClick={() => editor.chain().focus().toggleBold().run()}
    />
  )
}
