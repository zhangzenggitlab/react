import type { Editor } from '@/components/editor/core/editor'
import { editorToolbarIcons } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function CodeBlock(editor: Editor) {
  return (
    <ToolbarButton
      active={editor.isActive('codeBlock')}
      icon={editorToolbarIcons.codeBlock}
      title="块代码"
      onClick={() => editor.chain().focus().toggleCodeBlock().run()}
    />
  )
}
