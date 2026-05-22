import { Select } from '@/components/editor/components'
import { getSelectionFormat } from '@/components/editor/core'
import type { Editor } from '@/components/editor/core/editor'

type FontOptionValue = 'default' | string

const fontOptions: Array<{ label: string; value: FontOptionValue; fontFamily?: string; disabled?: boolean }> = [
  { label: '最近使用', value: '__recent-title__', disabled: true },
  { label: '宋体', value: '__recent-font-songti__', fontFamily: '"SimSun", "Songti SC", serif', disabled: true },
  { label: '常用字体', value: '__common-title__', disabled: true },
  { label: '默认字体', value: 'default' },
  { label: '思源黑体', value: '"Noto Sans SC", "Microsoft YaHei", sans-serif', fontFamily: '"Noto Sans SC", "Microsoft YaHei", sans-serif' },
  { label: '思源宋体', value: '"Noto Serif SC", "Songti SC", serif', fontFamily: '"Noto Serif SC", "Songti SC", serif' },
  { label: '宋体', value: '"SimSun", "Songti SC", serif', fontFamily: '"SimSun", "Songti SC", serif' },
  { label: '黑体', value: '"SimHei", "Microsoft YaHei", sans-serif', fontFamily: '"SimHei", "Microsoft YaHei", sans-serif' },
  { label: '楷体', value: '"KaiTi", "STKaiti", serif', fontFamily: '"KaiTi", "STKaiti", serif' },
]

function getCurrentFontValue(editor: Editor): FontOptionValue {
  const format = getSelectionFormat(editor)
  if (!format.fontFamily) {
    return 'default'
  }

  const exists = fontOptions.some((item) => item.value === format.fontFamily)
  return exists ? format.fontFamily : 'default'
}

export function Font(editor: Editor) {
  return (
    <Select<FontOptionValue>
      width={132}
      value={getCurrentFontValue(editor)}
      options={fontOptions.map((item) => ({
        value: item.value,
        disabled: item.disabled,
        label: (
          <span style={item.fontFamily ? { fontFamily: item.fontFamily } : undefined}>
            {item.label}
          </span>
        ),
      }))}
      onChange={(value) => {
        if (value === 'default') {
          editor.chain().focus().unsetFontFamily().run()
          return
        }

        editor.chain().focus().setFontFamily(value).run()
      }}
    />
  )
}
