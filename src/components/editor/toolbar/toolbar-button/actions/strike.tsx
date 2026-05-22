import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Strike(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.strike}
      icon={editorToolbarIcons.strike}
      title="删除线"
      onClick={() => editor.chain().focus().toggleStrike().run()}
    />
  )
}
