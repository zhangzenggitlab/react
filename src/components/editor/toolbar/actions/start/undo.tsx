import type { Editor } from '@/components/editor/core/editor'
import { undo } from '@/components/editor/svg'
import { ToolbarButton } from './toolbar-button'

export function Undo(editor: Editor) {
  return (
    <ToolbarButton
      icon={<img src={undo.default} alt="undo" className="w-4 h-4" />}
      title="撤销"
      disabled={!editor.can().chain().focus().undo().run()}
      onClick={() => editor.chain().focus().undo().run()}
    />
  )
}
