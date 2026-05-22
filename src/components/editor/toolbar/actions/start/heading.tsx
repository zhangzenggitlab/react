import { Select } from '@/components/editor/components'
import { getSelectionFormat } from '@/components/editor/core'
import type { Editor } from '@/components/editor/core/editor'

const headingOptions = [
  { label: '正文', value: 'paragraph' },
  { label: '标题 1', value: 'heading-1', level: 1 },
  { label: '标题 2', value: 'heading-2', level: 2 },
  { label: '标题 3', value: 'heading-3', level: 3 },
  { label: '标题 4', value: 'heading-4', level: 4 },
  { label: '标题 5', value: 'heading-5', level: 5 },
  { label: '标题 6', value: 'heading-6', level: 6 },
]

function getCurrentHeadingValue(editor: Editor) {
  const format = getSelectionFormat(editor)

  if (format.paragraph) {
    return 'paragraph'
  }

  if (format.headingLevel) {
    return `heading-${format.headingLevel}`
  }

  return 'paragraph'
}

export function Heading(editor: Editor) {
  return (
    <Select
      value={getCurrentHeadingValue(editor)}
      options={headingOptions}
      onChange={(value) => {
        if (value === 'paragraph') {
          editor.chain().focus().setParagraph().run()
          return
        }

        const level = Number(value.split('-')[1]) as 1 | 2 | 3 | 4 | 5 | 6
        editor.chain().focus().setHeading({ level }).run()
      }}
    />
  )
}
