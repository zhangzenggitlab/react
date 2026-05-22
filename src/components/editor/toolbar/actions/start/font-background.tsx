import { ColorPicker } from 'antd'

import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'

import { ToolbarButton } from './toolbar-button'

const colorPresets = [
  {
    label: '标准色',
    colors: ['#c81e1e', '#ea580c', '#f59e0b', '#facc15', '#84cc16', '#22c55e', '#3b82f6', '#1d4ed8', '#6d28d9'],
  },
  {
    label: '浅色',
    colors: ['#fee2e2', '#ffedd5', '#fef3c7', '#fef9c3', '#ecfccb', '#dcfce7', '#dbeafe', '#e0e7ff', '#ede9fe'],
  },
  {
    label: '深色',
    colors: ['#7f1d1d', '#9a3412', '#92400e', '#854d0e', '#3f6212', '#166534', '#1e3a8a', '#172554', '#4c1d95'],
  },
]

export function FontBackground(editor: Editor) {
  const format = getSelectionFormat(editor)
  const currentColor = format.highlightColor ?? '#fef08a'
  const disabled = !editor.can().chain().focus().setHighlight({ color: '#fef08a' }).run()

  return (
    <ColorPicker
      trigger="click"
      placement="bottomLeft"
      disabled={disabled}
      value={currentColor}
      presets={colorPresets}
      onChangeComplete={(_, css) => {
        editor.chain().focus().setHighlight({ color: css }).run()
      }}
    >
      <ToolbarButton
        active={format.highlight}
        disabled={disabled}
        title="字体背景色"
        onDoubleClick={() => editor.chain().focus().unsetHighlight().run()}
        icon={
          <span className="inline-flex flex-col items-center leading-none">
            <span className="text-xs font-semibold text-current">A</span>
            <span className="mt-0.5 h-0.5 w-4 rounded-full" style={{ backgroundColor: currentColor }} />
          </span>
        }
      />
    </ColorPicker>
  )
}
