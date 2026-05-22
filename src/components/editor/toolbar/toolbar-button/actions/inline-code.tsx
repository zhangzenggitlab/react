import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function InlineCode(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.code}
      icon={editorToolbarIcons.codeBlock}
      title="行内代码"
      onClick={() => editor.chain().focus().toggleCode().run()}
    />
  )
}
