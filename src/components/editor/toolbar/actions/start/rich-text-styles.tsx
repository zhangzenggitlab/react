import type { Editor } from '@/components/editor/core/editor'

import { Bold } from './bold'
import { Italic } from './italic'
import { Strike } from './strike'
import { InlineCode } from './inline-code'
import { CodeBlock } from './code-block'
import { Underline } from './underline'
import { Highlight } from './highlight'
import { FontBackground } from './font-background'
import { Link } from './link'
import { Superscript } from './superscript'
import { Subscript } from './subscript'

export function RichTextStyles(editor: Editor) {
  return (
    <>
      {Bold(editor)}
      {Italic(editor)}
      {Strike(editor)}
      {InlineCode(editor)}
      {CodeBlock(editor)}
      {Underline(editor)}
      {Highlight(editor)}
      {FontBackground(editor)}
      {Link(editor)}
      {Superscript(editor)}
      {Subscript(editor)}
    </>
  )
}
