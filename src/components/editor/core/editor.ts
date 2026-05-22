import { Editor as TiptapEditor } from '@tiptap/core'
import Dropcursor from '@tiptap/extension-dropcursor'
import Placeholder from '@tiptap/extension-placeholder'
import StarterKit from '@tiptap/starter-kit'
import React from 'react'

import type { EditorOptionsType } from './define'
import * as configExtensions from '../config'

const builtinExtensions = Object.values(configExtensions)

export class Editor extends TiptapEditor {
  /** 工具栏按钮 */
  toolbarButtons: ((editor: Editor) => React.ReactNode)[] = []

  constructor(options: EditorOptionsType) {
    const { extensions = [], ...option } = options

    super({
      injectCSS: true,
      autofocus: true,
      extensions: [
        StarterKit.configure({
          dropcursor: false,
          horizontalRule: false,
        }),
        Dropcursor.configure({
          color: '#9ca3af',
          width: 2,
        }),
        Placeholder.configure({
          placeholder: '请输入内容...',
          showOnlyWhenEditable: true,
          showOnlyCurrent: true,
        }),
        ...builtinExtensions,
        ...extensions,
      ],
      ...option,
    })

    this.toolbarButtons = options.toolbarButtons ?? [
      ...(options.startToolbarButtons ?? []),
      ...(options.insertToolbarButtons ?? []),
    ]
  }
}
