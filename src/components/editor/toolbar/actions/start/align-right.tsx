import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { alignRight } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignRight(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'right'}
      icon={<img src={alignRight.default} alt="align-right" className="w-4 h-4" />}
      title="右对齐"
      onClick={() => editor.chain().focus().setTextAlign('right').run()}
    />
  )
}
