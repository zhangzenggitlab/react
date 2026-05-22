import { Editor as TiptapEditor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import React from 'react'

import type { EditorOptionsType } from './define'
import * as configExtensions from '../config'

const builtinExtensions = Object.values(configExtensions)

export class Editor extends TiptapEditor {
  /** 开始工具栏按钮 */
  startToolbarButtons: ((editor: Editor) => React.ReactNode)[] = []

  /** 插入工具栏按钮 */
  insertToolbarButtons: ((editor: Editor) => React.ReactNode)[] = []

  constructor(options: EditorOptionsType) {
    const { extensions = [], ...option } = options

    super({
      injectCSS: true,
      autofocus: true,
      extensions: [StarterKit, ...builtinExtensions, ...extensions],
      ...option,
    })

    this.startToolbarButtons = options.startToolbarButtons ?? []
    this.insertToolbarButtons = options.insertToolbarButtons ?? []
  }
}
