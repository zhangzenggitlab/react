import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { underline } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Underline(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.underline}
      icon={<img src={underline.default} alt="underline" className="w-4 h-4" />}
      title="下划线"
      disabled={!editor.can().chain().focus().toggleUnderline().run()}
      onClick={() => editor.chain().focus().toggleUnderline().run()}
    />
  )
}
