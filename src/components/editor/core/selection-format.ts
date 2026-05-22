import type { Editor } from './editor'

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

export interface SelectionFormat {
  bold: boolean
  italic: boolean
  strike: boolean
  code: boolean
  underline: boolean
  highlight: boolean
  subscript: boolean
  superscript: boolean
  paragraph: boolean
  textAlign: string | null
  fontFamily: string | null
  fontSize: string | null
  headingLevel: HeadingLevel | null
  heading: Record<string, unknown>
  link: {
    href: string | null
  }
}

function parseHeadingLevel(level: unknown): HeadingLevel | null {
  if (typeof level !== 'number') {
    return null
  }

  if (level < 1 || level > 6) {
    return null
  }

  return level as HeadingLevel
}

/**
 * 获取当前选区的文本格式状态，供工具栏统一消费。
 */
export function getSelectionFormat(editor: Editor): SelectionFormat {
  const heading = editor.getAttributes('heading') as { level?: unknown; textAlign?: string }
  const link = editor.getAttributes('link') as { href?: string }
  const paragraph = editor.getAttributes('paragraph') as { textAlign?: string }
  const textStyle = editor.getAttributes('textStyle') as { fontFamily?: string; fontSize?: string }
  const headingLevel = editor.isActive('heading') ? parseHeadingLevel(heading.level) : null
  const textAlign = heading.textAlign ?? paragraph.textAlign ?? null

  return {
    bold: editor.isActive('bold'),
    italic: editor.isActive('italic'),
    strike: editor.isActive('strike'),
    code: editor.isActive('code'),
    underline: editor.isActive('underline'),
    highlight: editor.isActive('highlight'),
    subscript: editor.isActive('subscript'),
    superscript: editor.isActive('superscript'),
    paragraph: editor.isActive('paragraph'),
    textAlign,
    fontFamily: textStyle.fontFamily ?? null,
    fontSize: textStyle.fontSize ?? null,
    headingLevel,
    heading,
    link: { href: link.href ?? null },
  }
}
