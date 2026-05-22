import { Extension } from '@tiptap/core'
import FontFamily from '@tiptap/extension-font-family'
import Highlight from '@tiptap/extension-highlight'
import Link from '@tiptap/extension-link'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import TextAlign from '@tiptap/extension-text-align'
import { FontSize, TextStyle } from '@tiptap/extension-text-style'
import Underline from '@tiptap/extension-underline'

export const ClassNameExtension = Extension.create({
  name: 'classNameExtension',
  addGlobalAttributes() {
    return [
      {
        types: [
          'paragraph',
          'heading',
          'blockquote',
          'codeBlock',
          'bulletList',
          'orderedList',
          'listItem',
          'horizontalRule',
          'hardBreak',
        ],
        attributes: {
          class: {
            default: null,
            parseHTML: (element) => element.getAttribute('class'),
            renderHTML: (attributes) => {
              if (!attributes.class) {
                return {}
              }

              return { class: attributes.class }
            },
          },
        },
      },
    ]
  },
})

export const UnderlineExtension = Underline

export const HighlightExtension = Highlight.configure({
  multicolor: false,
})

export const LinkExtension = Link.configure({
  openOnClick: false,
  autolink: true,
  defaultProtocol: 'https',
})

export const TextAlignExtension = TextAlign.configure({
  types: ['paragraph', 'heading'],
  defaultAlignment: 'left',
})

export const TextStyleExtension = TextStyle

export const FontFamilyExtension = FontFamily.configure({
  types: ['textStyle'],
})

export const FontSizeExtension = FontSize.configure({
  types: ['textStyle'],
})

export const SubscriptExtension = Subscript

export const SuperscriptExtension = Superscript
