import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { superscript } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Superscript(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.superscript}
      icon={<img src={superscript.default} alt="superscript" className="w-4 h-4" />}
      title="上标"
      disabled={!editor.can().chain().focus().toggleSuperscript().run()}
      onClick={() => editor.chain().focus().toggleSuperscript().run()}
    />
  )
}
