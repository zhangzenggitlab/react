import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { alignCenter } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignCenter(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'center'}
      icon={<img src={alignCenter.default} alt="align-center" className="w-4 h-4" />}
      title="居中对齐"
      onClick={() => editor.chain().focus().setTextAlign('center').run()}
    />
  )
}
