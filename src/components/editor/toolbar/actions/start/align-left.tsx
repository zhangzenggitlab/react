import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { alignLeft } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignLeft(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'left'}
      icon={<img src={alignLeft.default} alt="align-left" className="w-4 h-4" />}
      title="左对齐"
      onClick={() => editor.chain().focus().setTextAlign('left').run()}
    />
  )
}
