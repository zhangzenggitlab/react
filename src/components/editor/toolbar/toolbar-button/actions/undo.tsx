import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'
import { ToolbarButton } from './toolbar-button'

export function Undo(editor: Editor) {
  return (
    <ToolbarButton
      icon={editorToolbarIcons.undo}
      title="撤销"
      disabled={!editor.can().chain().focus().undo().run()}
      onClick={() => editor.chain().focus().undo().run()}
    />
  )
}
