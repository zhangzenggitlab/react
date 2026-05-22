import React from 'react'
import DragHandle from '@tiptap/extension-drag-handle-react'
import './assets/editor.css'

import { TableFloatingMenu } from './components/table-floating-menu'
import { Editor as TiptapEditor } from './core/editor'
import EditorToolbar from './toolbar'
import {
  Undo,
  Redo,
  Font,
  Text,
  LineHeight,
  ParagraphSpacing,
  Heading,
  Bold,
  Italic,
  Underline,
  Strike,
  InlineCode,
  CodeBlock,
  Highlight,
  FontColor,
  FontBackground,
  FormatPainter,
  Link,
  Superscript,
  Subscript,
  TextAlign,
  InsertLink,
  Image as InsertImage,
  InsertVideo,
  InsertAudio,
  InsertTable,
} from './toolbar/actions'

export const Editor = () => {
  const editorRootRef = React.useRef<HTMLDivElement>(null)
  const editorElementRef = React.useRef<HTMLDivElement>(null)

  const [editorInstance, setEditorInstance] = React.useState<TiptapEditor | null>(null)
  const [, forceUpdate] = React.useState(0)

  React.useEffect(() => {
    const editorInstance = new TiptapEditor({
      element: editorElementRef.current,
      toolbarButtons: [
        Undo,
        Redo,
        FormatPainter,

        Font,
        Text,
        Heading,
        Bold,
        Italic,
        Underline,
        Strike,
        InlineCode,
        CodeBlock,
        Highlight,
        FontColor,
        FontBackground,
        Link,
        Superscript,
        Subscript,
        TextAlign,

        LineHeight,
        ParagraphSpacing,
        () => <span className="mx-1 h-5 w-px bg-gray-200" aria-hidden="true" />,
        InsertLink,
        InsertImage,
        InsertVideo,
        InsertAudio,
        InsertTable,
      ],
      content: '',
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
    <div ref={editorRootRef} className="relative rounded-md border border-gray-100 bg-white overflow-auto">
      {editorInstance ? <EditorToolbar editor={editorInstance} /> : null}
      {editorInstance ? <TableFloatingMenu editor={editorInstance} containerRef={editorRootRef} /> : null}
      {editorInstance ? (
        <DragHandle
          editor={editorInstance}
          nested
          computePositionConfig={{
            placement: 'left-start',
            strategy: 'absolute',
          }}
        >
          <div className="editor-drag-handle" aria-label="拖动块内容">
            <span className="editor-drag-handle-dot" />
            <span className="editor-drag-handle-dot" />
            <span className="editor-drag-handle-dot" />
            <span className="editor-drag-handle-dot" />
            <span className="editor-drag-handle-dot" />
            <span className="editor-drag-handle-dot" />
          </div>
        </DragHandle>
      ) : null}
      <div ref={editorElementRef} className="editorRefs p-4"></div>
    </div>
  )
}
