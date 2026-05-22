import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignLeft(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'left'}
      icon={editorToolbarIcons.alignLeft}
      title="左对齐"
      onClick={() => editor.chain().focus().setTextAlign('left').run()}
    />
  )
}
