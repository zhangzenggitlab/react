import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignRight(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'right'}
      icon={editorToolbarIcons.alignRight}
      title="右对齐"
      onClick={() => editor.chain().focus().setTextAlign('right').run()}
    />
  )
}
