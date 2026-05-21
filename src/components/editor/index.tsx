import React from 'react'

import { Editor as TiptapEditor } from './core/editor'
import { Leading } from './components'

export const Editor = () => {
  const editorElementRef = React.useRef<HTMLDivElement>(null)
  const toolbarElementRef = React.useRef<HTMLDivElement>(null)

  const [toolbarElement, setToolbarElement] = React.useState<React.ReactNode[]>([])
  const [, forceUpdate] = React.useState(0)

  React.useEffect(() => {
    const editorInstance = new TiptapEditor({
      element: editorElementRef.current,
      toolbarElement: toolbarElementRef.current,
      toolbarButtons: [Leading],
    })
    setToolbarElement(editorInstance.toolbarButtons)
    const handleChange = () => forceUpdate((value) => value + 1)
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
      {toolbarElement}
      <div ref={editorElementRef} className="editorRefs"></div>
    </div>
  )
}
