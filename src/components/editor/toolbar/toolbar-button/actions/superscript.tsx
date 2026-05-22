import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'

import { ToolbarButton } from './toolbar-button'

export function Superscript(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.superscript}
      title="上标"
      onClick={() => editor.chain().focus().toggleSuperscript().run()}
    >
      x<sup>2</sup>
    </ToolbarButton>
  )
}
