import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { alignJustify } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignJustify(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'justify' && format.textAlignLast !== 'justify'}
      icon={<img src={alignJustify.default} alt="align-justify" className="w-4 h-4" />}
      title="两端对齐"
      onClick={() => {
        const nodeType = editor.isActive('heading') ? 'heading' : 'paragraph'
        editor.chain().focus().setTextAlign('justify').updateAttributes(nodeType, { textAlignLast: null }).run()
      }}
    />
  )
}
