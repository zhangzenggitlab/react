import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { inlineCode } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function InlineCode(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.code}
      icon={<img src={inlineCode.default} alt="inline-code" className="w-4 h-4" />}
      title="行内代码"
      disabled={!editor.can().chain().focus().toggleCode().run()}
      onClick={() => editor.chain().focus().toggleCode().run()}
    />
  )
}
