import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { subscript } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Subscript(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.subscript}
      icon={<img src={subscript.default} alt="subscript" className="w-4 h-4" />}
      title="下标"
      disabled={!editor.can().chain().focus().toggleSubscript().run()}
      onClick={() => editor.chain().focus().toggleSubscript().run()}
    />
  )
}
