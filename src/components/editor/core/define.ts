import type { EditorOptions as TiptapEditorOptions, Extensions } from '@tiptap/core'
import type { Editor } from './editor'
/**
 * 编辑器选项配置
 */
export interface EditorOptionsType extends Partial<Omit<TiptapEditorOptions, 'extensions' | 'element'>> {
  /** 渲染节点 */
  element?: HTMLElement | null
  /** 渲染工具栏节点 */
  toolbarElement?: HTMLElement | null
  /** 扩展 */
  extensions?: Extensions
  /** 工具栏按钮 */
  toolbarButtons?: ((editor: Editor) => React.ReactNode)[]
}
