import React from 'react'

import type { Editor } from '../core/editor'

function ToolbarActionItem({ editor, render }: { editor: Editor; render: (editor: Editor) => React.ReactNode }) {
  return <>{render(editor)}</>
}

export default function EditorToolbar({ editor }: { editor: Editor }) {
  return (
    <div className="editor-toolbar border-b border-gray-100 px-3 py-2 sticky top-0 bg-white z-10 shadow-sm">
      <div className="flex flex-wrap items-center gap-1">
        {editor.toolbarButtons?.map((render, index) => (
          <div key={`toolbar-button-${index}`}>
            <ToolbarActionItem editor={editor} render={render} />
          </div>
        ))}
      </div>
    </div>
  )
}
