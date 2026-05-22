import { Select } from '@/components/editor/components'
import { getSelectionFormat } from '@/components/editor/core'
import type { Editor } from '@/components/editor/core/editor'

type FontOptionValue = 'default' | string

const fontOptions: Array<{ label: string; value: FontOptionValue; fontFamily?: string; disabled?: boolean }> = [
  { label: '最近使用', value: '__recent-title__', disabled: true },
  { label: '宋体', value: '__recent-font-songti__', fontFamily: '"SimSun", "Songti SC", serif', disabled: true },
  { label: '常用字体', value: '__common-title__', disabled: true },
  { label: '默认字体', value: 'default' },
  { label: '微软雅黑', value: '"Microsoft YaHei", "PingFang SC", sans-serif', fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif' },
  { label: '思源黑体', value: '"Noto Sans SC", "Microsoft YaHei", sans-serif', fontFamily: '"Noto Sans SC", "Microsoft YaHei", sans-serif' },
  { label: '思源宋体', value: '"Noto Serif SC", "Songti SC", serif', fontFamily: '"Noto Serif SC", "Songti SC", serif' },
  { label: '宋体', value: '"SimSun", "Songti SC", serif', fontFamily: '"SimSun", "Songti SC", serif' },
  { label: '黑体', value: '"SimHei", "Microsoft YaHei", sans-serif', fontFamily: '"SimHei", "Microsoft YaHei", sans-serif' },
  { label: '楷体', value: '"KaiTi", "STKaiti", serif', fontFamily: '"KaiTi", "STKaiti", serif' },
  { label: '楷体_GB2312', value: '"KaiTi_GB2312", "KaiTi", serif', fontFamily: '"KaiTi_GB2312", "KaiTi", serif' },
  { label: '仿宋', value: '"FangSong", "STFangsong", serif', fontFamily: '"FangSong", "STFangsong", serif' },
  { label: '仿宋_GB2312', value: '"FangSong_GB2312", "FangSong", serif', fontFamily: '"FangSong_GB2312", "FangSong", serif' },
  { label: '华文宋体', value: '"STSong", "Songti SC", serif', fontFamily: '"STSong", "Songti SC", serif' },
  { label: '华文仿宋', value: '"STFangsong", "FangSong", serif', fontFamily: '"STFangsong", "FangSong", serif' },
  { label: '方正仿宋简体', value: '"FZFangSong-Z02S", "FangSong", serif', fontFamily: '"FZFangSong-Z02S", "FangSong", serif' },
  { label: '方正小标宋', value: '"FZXiaoBiaoSong-B05S", "STSong", serif', fontFamily: '"FZXiaoBiaoSong-B05S", "STSong", serif' },
  { label: '苹方', value: '"PingFang SC", "Microsoft YaHei", sans-serif', fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif' },
  { label: '冬青黑体简中文', value: '"Hiragino Sans GB", "PingFang SC", sans-serif', fontFamily: '"Hiragino Sans GB", "PingFang SC", sans-serif' },
  { label: '等线', value: '"DengXian", "Microsoft YaHei", sans-serif', fontFamily: '"DengXian", "Microsoft YaHei", sans-serif' },
  { label: '等线 Light', value: '"DengXian Light", "DengXian", sans-serif', fontFamily: '"DengXian Light", "DengXian", sans-serif' },
  { label: '幼圆', value: '"YouYuan", "Microsoft YaHei", sans-serif', fontFamily: '"YouYuan", "Microsoft YaHei", sans-serif' },
  { label: '隶书', value: '"LiSu", "STLiti", serif', fontFamily: '"LiSu", "STLiti", serif' },
  { label: '新宋体', value: '"NSimSun", "SimSun", serif', fontFamily: '"NSimSun", "SimSun", serif' },
  { label: 'Arial', value: 'Arial, "Helvetica Neue", Helvetica, sans-serif', fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif' },
  { label: 'Times New Roman', value: '"Times New Roman", Times, serif', fontFamily: '"Times New Roman", Times, serif' },
  { label: 'Verdana', value: 'Verdana, Geneva, sans-serif', fontFamily: 'Verdana, Geneva, sans-serif' },
  { label: 'Helvetica', value: 'Helvetica, Arial, sans-serif', fontFamily: 'Helvetica, Arial, sans-serif' },
  { label: 'Calibri', value: 'Calibri, "Segoe UI", sans-serif', fontFamily: 'Calibri, "Segoe UI", sans-serif' },
  { label: 'Cambria', value: 'Cambria, "Times New Roman", serif', fontFamily: 'Cambria, "Times New Roman", serif' },
  { label: 'Tahoma', value: 'Tahoma, "Segoe UI", sans-serif', fontFamily: 'Tahoma, "Segoe UI", sans-serif' },
  { label: 'Georgia', value: 'Georgia, "Times New Roman", serif', fontFamily: 'Georgia, "Times New Roman", serif' },
  { label: 'Comic Sans MS', value: '"Comic Sans MS", "Comic Sans", cursive', fontFamily: '"Comic Sans MS", "Comic Sans", cursive' },
  { label: 'Impact', value: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif', fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' },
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
