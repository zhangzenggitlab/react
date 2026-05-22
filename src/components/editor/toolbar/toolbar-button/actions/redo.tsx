import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Redo(editor: Editor) {
  return (
    <ToolbarButton
      icon={editorToolbarIcons.redo}
      title="重做"
      disabled={!editor.can().chain().focus().redo().run()}
      onClick={() => editor.chain().focus().redo().run()}
    />
  )
}
