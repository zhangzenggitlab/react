import { Editor as TiptapEditor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import React from 'react'

import type { EditorOptionsType } from './define'
import * as configExtensions from '../config'

const builtinExtensions = Object.values(configExtensions)

export class Editor extends TiptapEditor {
  /** 工具栏按钮 */
  toolbarButtons: React.ReactNode[] = []

  constructor(options: EditorOptionsType) {
    const { extensions = [], ...option } = options

    super({
      injectCSS: true,
      autofocus: true,
      extensions: [StarterKit, ...builtinExtensions, ...extensions],
      ...option,
    })

    this.toolbarButtons =
      options.toolbarButtons?.map((render, index) =>
        React.createElement(React.Fragment, { key: `toolbar-button-${index}` }, render(this)),
      ) ?? []
  }
}
