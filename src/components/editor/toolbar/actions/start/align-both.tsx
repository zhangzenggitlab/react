import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { alignBoth } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function AlignBoth(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.textAlign === 'justify' && format.textAlignLast === 'justify'}
      icon={<img src={alignBoth.default} alt="align-both" className="w-4 h-4" />}
      title="双端对齐"
      onClick={() => {
        const nodeType = editor.isActive('heading') ? 'heading' : 'paragraph'
        editor.chain().focus().setTextAlign('justify').updateAttributes(nodeType, { textAlignLast: 'justify' }).run()
      }}
    />
  )
}
