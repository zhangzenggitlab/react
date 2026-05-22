import React from 'react'

import { Editor as EditorComponent, type EditorRef } from '@/components'
import editorTutorialHtml from './text'

const Editor = () => {
  const editorRef = React.useRef<EditorRef>(null)

  const [content, setContent] = React.useState(editorTutorialHtml)

  function getContent() {
    console.log(editorRef.current?.getEditor()?.getHTML())
  }

  function getText() {
    console.log(editorRef.current?.getEditor()?.getText())
  }
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          className="rounded border border-gray-200 px-3 py-1 text-sm"
          onClick={() => setContent('<p>通过按钮动态切换内容 A</p>')}
        >
          设置内容 A
        </button>
        <button type="button" className="rounded border border-gray-200 px-3 py-1 text-sm" onClick={() => getContent()}>
          获取HTML内容
        </button>
        <button type="button" className="rounded border border-gray-200 px-3 py-1 text-sm" onClick={() => getText()}>
          获取文本内容
        </button>
      </div>
      <EditorComponent ref={editorRef} content={content} />
    </div>
  )
}

export default Editor
