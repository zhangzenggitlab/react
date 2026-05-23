import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { italic } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Italic(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.italic}
      icon={<img src={italic.default} alt="italic" className="w-4 h-4" />}
      title="斜体"
      disabled={!editor.can().chain().focus().toggleItalic().run()}
      onClick={() => editor.chain().focus().toggleItalic().run()}
    />
  )
}
