import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { highlight } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Highlight(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.highlight}
      icon={<img src={highlight.default} alt="highlight" className="w-4 h-4" />}
      title="高亮"
      disabled={!editor.can().chain().focus().toggleHighlight().run()}
      onClick={() => editor.chain().focus().toggleHighlight().run()}
    />
  )
}
