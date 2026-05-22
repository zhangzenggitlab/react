import React from 'react'
import { Tabs } from 'antd'

import type { Editor } from '../core/editor'
import { EditorToolbarGroupEnum } from '../define'

function ToolbarActionItem({
  editor,
  render,
}: {
  editor: Editor
  render: (editor: Editor) => React.ReactNode
}) {
  return <>{render(editor)}</>
}

export default function EditorToolbar({ editor }: { editor: Editor }) {
  const [activeTab, setActiveTab] = React.useState<string>('1')

  return (
    <div className="editor-toolbar border-b border-gray-100 ">
      <Tabs
        size="small"
        items={[
          { label: '开始', key: EditorToolbarGroupEnum.开始 },
          { label: '插入', key: EditorToolbarGroupEnum.插入 },
        ]}
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key)}
        indicator={{ align: 'center' }}
      />

      <div className="flex flex-wrap items-center gap-1">
        {activeTab === EditorToolbarGroupEnum.开始 &&
          editor.startToolbarButtons?.map((render, index) => (
            <div key={`toolbar-button-${index}`}>
              <ToolbarActionItem editor={editor} render={render} />
            </div>
          ))}
        {activeTab === EditorToolbarGroupEnum.插入 &&
          editor.insertToolbarButtons?.map((render, index) => (
            <div key={`toolbar-insert-button-${index}`}>
              <ToolbarActionItem editor={editor} render={render} />
            </div>
          ))}
      </div>
    </div>
  )
}
