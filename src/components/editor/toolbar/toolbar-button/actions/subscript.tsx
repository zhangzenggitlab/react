import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'

import { ToolbarButton } from './toolbar-button'

export function Subscript(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.subscript}
      title="下标"
      onClick={() => editor.chain().focus().toggleSubscript().run()}
    >
      x<sub>2</sub>
    </ToolbarButton>
  )
}
