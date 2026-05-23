import type { Editor } from '@/components/editor/core/editor'

import { AlignLeft } from './align-left'
import { AlignCenter } from './align-center'
import { AlignRight } from './align-right'
import { AlignJustify } from './align-justify'
import { AlignBoth } from './align-both'

export function TextAlign(editor: Editor) {
  return (
    <>
      {AlignLeft(editor)}
      {AlignCenter(editor)}
      {AlignRight(editor)}
      {AlignJustify(editor)}
      {AlignBoth(editor)}
    </>
  )
}
