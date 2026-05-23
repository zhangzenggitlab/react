import type { Editor } from '@/components/editor/core/editor'
import { codeBlock } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function CodeBlock(editor: Editor) {
  return (
    <ToolbarButton
      active={editor.isActive('codeBlock')}
      icon={<img src={codeBlock.default} alt="code-block" className="w-4 h-4" />}
      title="块代码"
      disabled={!editor.can().chain().focus().toggleCodeBlock().run()}
      onClick={() => editor.chain().focus().toggleCodeBlock().run()}
    />
  )
}
