import { Select } from '@/components/editor/components'
import { getSelectionFormat } from '@/components/editor/core'
import type { Editor } from '@/components/editor/core/editor'

type TextSizeOptionValue = 'default' | string

const textSizeOptions: Array<{ label: string; value: TextSizeOptionValue; disabled?: boolean }> = [
  { label: '最近使用', value: '__recent-title__', disabled: true },
  { label: '14', value: '__recent-size-14__', disabled: true },
  { label: '常用字号', value: '__common-title__', disabled: true },
  { label: '默认', value: 'default' },
  { label: '12', value: '12px' },
  { label: '14', value: '14px' },
  { label: '16', value: '16px' },
  { label: '18', value: '18px' },
  { label: '24', value: '24px' },
  { label: '36', value: '36px' },
]

function getCurrentTextSizeValue(editor: Editor): TextSizeOptionValue {
  const format = getSelectionFormat(editor)
  if (!format.fontSize) {
    return 'default'
  }

  const exists = textSizeOptions.some((item) => item.value === format.fontSize)
  return exists ? format.fontSize : 'default'
}

export function Text(editor: Editor) {
  return (
    <Select<TextSizeOptionValue>
      width={92}
      value={getCurrentTextSizeValue(editor)}
      options={textSizeOptions}
      onChange={(value) => {
        if (value === 'default') {
          editor.chain().focus().unsetFontSize().run()
          return
        }

        editor.chain().focus().setFontSize(value).run()
      }}
    />
  )
}
