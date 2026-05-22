import type { Editor } from '@/components/editor/core/editor'

import { AlignLeft } from './align-left'
import { AlignCenter } from './align-center'
import { AlignRight } from './align-right'

export function TextAlign(editor: Editor) {
  return (
    <>
      {AlignLeft(editor)}
      {AlignCenter(editor)}
      {AlignRight(editor)}
    </>
  )
}
