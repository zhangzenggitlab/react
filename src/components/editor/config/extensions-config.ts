import { Extension, Node, mergeAttributes } from '@tiptap/core'
import FontFamily from '@tiptap/extension-font-family'
import Highlight from '@tiptap/extension-highlight'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import TextAlign from '@tiptap/extension-text-align'
import { Color, FontSize, TextStyle } from '@tiptap/extension-text-style'
import Underline from '@tiptap/extension-underline'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    lineHeight: {
      setLineHeight: (lineHeight: string) => ReturnType
      unsetLineHeight: () => ReturnType
    }
    paragraphSpacing: {
      setParagraphSpacing: (paragraphSpacing: string) => ReturnType
      unsetParagraphSpacing: () => ReturnType
    }
  }
}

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
  multicolor: true,
})

export const LinkExtension = Link.configure({
  openOnClick: false,
  autolink: true,
  defaultProtocol: 'https',
})

export const ImageExtension = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: null,
        parseHTML: (element) => element.getAttribute('width'),
        renderHTML: (attributes) => {
          if (!attributes.width) {
            return {}
          }

          return { width: attributes.width }
        },
      },
      height: {
        default: null,
        parseHTML: (element) => element.getAttribute('height'),
        renderHTML: (attributes) => {
          if (!attributes.height) {
            return {}
          }

          return { height: attributes.height }
        },
      },
    }
  },
}).configure({
  allowBase64: true,
})

function parseBooleanAttr(value: string | null, defaultValue: boolean): boolean {
  if (value === null) {
    return defaultValue
  }
  return value !== 'false'
}

export const VideoExtension = Node.create({
  name: 'video',
  group: 'block',
  atom: true,
  draggable: true,
  selectable: true,
  addAttributes() {
    return {
      src: {
        default: null,
      },
      controls: {
        default: true,
        parseHTML: (element) => parseBooleanAttr(element.getAttribute('controls'), true),
      },
      width: {
        default: null,
      },
      height: {
        default: null,
      },
    }
  },
  parseHTML() {
    return [{ tag: 'video[src]' }]
  },
  renderHTML({ HTMLAttributes }) {
    const attrs = { ...HTMLAttributes } as Record<string, unknown>
    if (attrs.controls === true) {
      attrs.controls = 'controls'
    }
    if (attrs.controls === false) {
      delete attrs.controls
    }
    return ['video', mergeAttributes(attrs)]
  },
})

export const AudioExtension = Node.create({
  name: 'audio',
  group: 'block',
  atom: true,
  draggable: true,
  selectable: true,
  addAttributes() {
    return {
      src: {
        default: null,
      },
      controls: {
        default: true,
        parseHTML: (element) => parseBooleanAttr(element.getAttribute('controls'), true),
      },
      preload: {
        default: 'metadata',
      },
    }
  },
  parseHTML() {
    return [{ tag: 'audio[src]' }]
  },
  renderHTML({ HTMLAttributes }) {
    const attrs = { ...HTMLAttributes } as Record<string, unknown>
    if (attrs.controls === true) {
      attrs.controls = 'controls'
    }
    if (attrs.controls === false) {
      delete attrs.controls
    }
    return ['audio', mergeAttributes(attrs)]
  },
})

export const TextAlignExtension = TextAlign.configure({
  types: ['paragraph', 'heading'],
  defaultAlignment: 'left',
})

export const TextAlignLastExtension = Extension.create({
  name: 'textAlignLastExtension',
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading'],
        attributes: {
          textAlignLast: {
            default: null,
            parseHTML: (element) => element.style.textAlignLast || element.getAttribute('data-text-align-last'),
            renderHTML: (attributes) => {
              if (!attributes.textAlignLast) {
                return {}
              }

              return {
                style: `text-align-last: ${attributes.textAlignLast};`,
                'data-text-align-last': attributes.textAlignLast,
              }
            },
          },
        },
      },
    ]
  },
})

export const LineHeightExtension = Extension.create({
  name: 'lineHeightExtension',
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading'],
        attributes: {
          lineHeight: {
            default: null,
            parseHTML: (element) => element.style.lineHeight || element.getAttribute('data-line-height'),
            renderHTML: (attributes) => {
              if (!attributes.lineHeight) {
                return {}
              }

              return {
                style: `line-height: ${attributes.lineHeight};`,
                'data-line-height': attributes.lineHeight,
              }
            },
          },
        },
      },
    ]
  },
  addCommands() {
    return {
      setLineHeight:
        (lineHeight) =>
        ({ chain }) =>
          chain()
            .updateAttributes('paragraph', { lineHeight })
            .updateAttributes('heading', { lineHeight })
            .run(),
      unsetLineHeight:
        () =>
        ({ chain }) =>
          chain()
            .resetAttributes('paragraph', 'lineHeight')
            .resetAttributes('heading', 'lineHeight')
            .run(),
    }
  },
})

export const ParagraphSpacingExtension = Extension.create({
  name: 'paragraphSpacingExtension',
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading'],
        attributes: {
          paragraphSpacing: {
            default: null,
            parseHTML: (element) => element.getAttribute('data-paragraph-spacing') || element.style.marginTop,
            renderHTML: (attributes) => {
              if (!attributes.paragraphSpacing) {
                return {}
              }

              return {
                style: `margin-top: ${attributes.paragraphSpacing}; margin-bottom: ${attributes.paragraphSpacing};`,
                'data-paragraph-spacing': attributes.paragraphSpacing,
              }
            },
          },
        },
      },
    ]
  },
  addCommands() {
    return {
      setParagraphSpacing:
        (paragraphSpacing) =>
        ({ chain }) =>
          chain()
            .updateAttributes('paragraph', { paragraphSpacing })
            .updateAttributes('heading', { paragraphSpacing })
            .run(),
      unsetParagraphSpacing:
        () =>
        ({ chain }) =>
          chain()
            .resetAttributes('paragraph', 'paragraphSpacing')
            .resetAttributes('heading', 'paragraphSpacing')
            .run(),
    }
  },
})

export const TextStyleExtension = TextStyle

export const FontFamilyExtension = FontFamily.configure({
  types: ['textStyle'],
})

export const FontSizeExtension = FontSize.configure({
  types: ['textStyle'],
})

export const ColorExtension = Color.configure({
  types: ['textStyle'],
})

export const SubscriptExtension = Subscript

export const SuperscriptExtension = Superscript
