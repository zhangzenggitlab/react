import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Highlight(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.highlight}
      icon={editorToolbarIcons.highlight}
      title="高亮"
      onClick={() => editor.chain().focus().toggleHighlight().run()}
    />
  )
}
