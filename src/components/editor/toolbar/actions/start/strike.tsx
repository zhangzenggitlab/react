import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { strike } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

export function Strike(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={format.strike}
      icon={<img src={strike.default} alt="strike" className="w-4 h-4" />}
      title="删除线"
      disabled={!editor.can().chain().focus().toggleStrike().run()}
      onClick={() => editor.chain().focus().toggleStrike().run()}
    />
  )
}
