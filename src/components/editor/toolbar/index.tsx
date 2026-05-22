import type { Editor } from '../core/editor'

export default function EditorToolbar({ editor }: { editor: Editor }) {
  return (
    <div className="editor-toolbar mb-2 border-b border-gray-100 pb-2">
      <div className="flex flex-wrap items-center gap-1">
        {editor.toolbarButtons.map((render, index) => (
          <div key={`toolbar-button-${index}`}>{render(editor)}</div>
        ))}
      </div>
    </div>
  )
}
