import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignCenter(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'center'}
      icon={editorToolbarIcons.alignCenter}
      title="居中对齐"
      onClick={() => editor.chain().focus().setTextAlign('center').run()}
    />
  )
}
