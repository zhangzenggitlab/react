import type { Editor } from '@/components/editor/core/editor'
import { redo } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Redo(editor: Editor) {
  return (
    <ToolbarButton
      icon={<img src={redo.default} alt="redo" className="w-4 h-4" />}
      title="重做"
      disabled={!editor.can().chain().focus().redo().run()}
      onClick={() => editor.chain().focus().redo().run()}
    />
  )
}
