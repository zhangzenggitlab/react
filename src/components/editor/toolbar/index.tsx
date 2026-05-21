import type { Editor } from '../core/editor'

export default function EditorToolbar({ editor }: Editor) {
  console.log(editor)
  return (
    <div className="editor-toolbar mb-2 border-b border-gray-100 pb-2">
      <div className="flex flex-wrap items-center gap-1">是</div>
    </div>
  )
}
