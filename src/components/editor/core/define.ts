import type { EditorOptions as TiptapEditorOptions, Extensions } from '@tiptap/core'

import type { Editor } from './editor'

/**
 * 编辑器选项配置
 */
export interface EditorOptionsType extends Partial<Omit<TiptapEditorOptions, 'extensions'>> {
  /** 扩展 */
  extensions?: Extensions

  /** 工具栏按钮 */
  toolbarButtons?: ((editor: Editor) => React.ReactNode)[]

  /** 开始工具栏按钮 */
  startToolbarButtons?: ((editor: Editor) => React.ReactNode)[]
  /** 插入工具栏按钮 */
  insertToolbarButtons?: ((editor: Editor) => React.ReactNode)[]
}
