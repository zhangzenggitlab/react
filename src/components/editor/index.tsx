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
  InsertDivider,
  DocumentTransfer,
} from './toolbar/actions'

export interface EditorRef {
  getEditor: () => TiptapEditor | null
}

interface EditorProps {
  content?: string
  onEditorReady?: (editor: TiptapEditor) => void
  readOnly?: boolean
  readonly?: boolean
}

export const Editor = React.forwardRef<EditorRef, EditorProps>(
  ({ content = '', onEditorReady, readOnly = false, readonly }, ref) => {
    const isReadOnly = readonly ?? readOnly
    const editorRootRef = React.useRef<HTMLDivElement>(null)
    const editorElementRef = React.useRef<HTMLDivElement>(null)
    const contentRef = React.useRef(content)
    const onEditorReadyRef = React.useRef(onEditorReady)
    const readOnlyRef = React.useRef(isReadOnly)

    const [editorInstance, setEditorInstance] = React.useState<TiptapEditor | null>(null)
    const [, forceUpdate] = React.useState(0)

    React.useImperativeHandle(
      ref,
      () => ({
        getEditor: () => editorInstance,
      }),
      [editorInstance],
    )

    React.useEffect(() => {
      contentRef.current = content
    }, [content])

    React.useEffect(() => {
      onEditorReadyRef.current = onEditorReady
    }, [onEditorReady])

    React.useEffect(() => {
      readOnlyRef.current = isReadOnly
    }, [isReadOnly])

    React.useEffect(() => {
      if (!editorInstance) return

      const nextContent = content ?? ''
      // Avoid resetting selection/history when incoming content is unchanged.
      if (editorInstance.getHTML() === nextContent) return

      editorInstance.commands.setContent(nextContent, { emitUpdate: false })
    }, [content, editorInstance])

    React.useEffect(() => {
      const editorInstance = new TiptapEditor({
        element: editorElementRef.current,
        editable: !readOnlyRef.current,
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
          InsertDivider,
          InsertTable,
          DocumentTransfer,
        ],
        content: contentRef.current,
      })

      setEditorInstance(editorInstance)
      onEditorReadyRef.current?.(editorInstance)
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

    React.useEffect(() => {
      if (!editorInstance) return
      editorInstance.setEditable(!isReadOnly)
    }, [editorInstance, isReadOnly])

    return (
      <div ref={editorRootRef} className="relative rounded-md border border-gray-100 bg-white">
        {editorInstance && !isReadOnly ? <EditorToolbar editor={editorInstance} /> : null}
        {editorInstance && !isReadOnly ? <TableFloatingMenu editor={editorInstance} containerRef={editorRootRef} /> : null}
        {editorInstance && !isReadOnly ? (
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
  },
)

Editor.displayName = 'Editor'
