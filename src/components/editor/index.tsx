import React from 'react'
import './assets/editor.css'

import { Editor as TiptapEditor } from './core/editor'
import EditorToolbar from './toolbar'
import { Heading, Redo, RichTextStyles, TextAlign, Undo } from './toolbar/toolbar-button'

export const Editor = () => {
  const editorElementRef = React.useRef<HTMLDivElement>(null)

  const [editorInstance, setEditorInstance] = React.useState<TiptapEditor | null>(null)
  const [, forceUpdate] = React.useState(0)

  React.useEffect(() => {
    const editorInstance = new TiptapEditor({
      element: editorElementRef.current,
      toolbarButtons: [Undo, Redo, Heading, RichTextStyles, TextAlign],
      content: '<h1>Hello, world!</h1>',
    })
    setEditorInstance(editorInstance)
    const handleChange = () => {
      forceUpdate((value) => value + 1)
    }
    editorInstance.on('selectionUpdate', handleChange)
    editorInstance.on('transaction', handleChange)

    return () => {
      editorInstance.off('selectionUpdate', handleChange)
      editorInstance.off('transaction', handleChange)
      editorInstance.destroy()
    }
  }, [])

  return (
    <div className="bg-white p-2 rounded-md shadow-md">
      {editorInstance ? <EditorToolbar editor={editorInstance} /> : null}
      <div ref={editorElementRef} className="editorRefs"></div>
    </div>
  )
}
