import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { bold } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Bold(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.bold}
      icon={<img src={bold.default} alt="bold" className="w-4 h-4" />}
      title="加粗"
      disabled={!editor.can().chain().focus().toggleBold().run()}
      onClick={() => editor.chain().focus().toggleBold().run()}
    />
  )
}
