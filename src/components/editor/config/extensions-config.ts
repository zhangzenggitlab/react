import { Extension, Node, ResizableNodeView, mergeAttributes } from '@tiptap/core'
import FontFamily from '@tiptap/extension-font-family'
import Highlight from '@tiptap/extension-highlight'
import HorizontalRule from '@tiptap/extension-horizontal-rule'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import { Table } from '@tiptap/extension-table'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import TableRow from '@tiptap/extension-table-row'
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

export const DividerExtension = HorizontalRule.extend({
  addAttributes() {
    return {
      dividerWidth: {
        default: '100%',
        parseHTML: (element) => element.getAttribute('data-divider-width') ?? element.style.width ?? '100%',
      },
      dividerHeight: {
        default: '1px',
        parseHTML: (element) =>
          element.getAttribute('data-divider-height') ?? element.style.borderTopWidth ?? element.style.height ?? '1px',
      },
      dividerColor: {
        default: '#e5e7eb',
        parseHTML: (element) =>
          element.getAttribute('data-divider-color') ?? element.style.borderTopColor ?? element.style.backgroundColor ?? '#e5e7eb',
      },
    }
  },
  renderHTML({ HTMLAttributes }) {
    const attrs = HTMLAttributes as {
      dividerWidth?: string
      dividerHeight?: string
      dividerColor?: string
    }
    const width = attrs.dividerWidth ?? '100%'
    const height = attrs.dividerHeight ?? '1px'
    const color = attrs.dividerColor ?? '#e5e7eb'

    return [
      'hr',
      mergeAttributes(this.options.HTMLAttributes, {
        'data-divider-width': width,
        'data-divider-height': height,
        'data-divider-color': color,
        style: `border: none; border-top: ${height} solid ${color}; width: ${width}; margin: 1em auto;`,
      }),
    ]
  },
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
  addNodeView() {
    const editor = this.editor

    function parseDimension(value: unknown): number | null {
      if (typeof value === 'number') {
        return Number.isFinite(value) && value > 0 ? value : null
      }

      if (typeof value === 'string' && value.trim() !== '') {
        const parsed = Number.parseFloat(value)
        return Number.isFinite(parsed) && parsed > 0 ? parsed : null
      }

      return null
    }

    function applyElementSize(element: HTMLElement, width: number | null, height: number | null) {
      if (width) {
        element.style.width = `${Math.round(width)}px`
      } else {
        element.style.removeProperty('width')
      }

      if (height) {
        element.style.height = `${Math.round(height)}px`
      } else {
        element.style.removeProperty('height')
      }
    }

    return ({ node, getPos, HTMLAttributes }) => {
      const image = document.createElement('img')

      Object.entries(HTMLAttributes).forEach(([key, value]) => {
        if (value == null) {
          return
        }
        if (key === 'width' || key === 'height') {
          return
        }
        image.setAttribute(key, String(value))
      })

      applyElementSize(image, parseDimension(node.attrs.width), parseDimension(node.attrs.height))
      image.style.maxWidth = '100%'
      image.style.display = 'block'

      return new ResizableNodeView({
        editor,
        element: image,
        node,
        getPos,
        onResize: (width, height) => {
          applyElementSize(image, width, height)
        },
        onCommit: (width, height) => {
          const pos = getPos()
          if (pos === undefined) {
            return
          }

          editor.commands.updateAttributes('image', {
            width: Math.round(width),
            height: Math.round(height),
          })
        },
        onUpdate: (updatedNode) => {
          if (updatedNode.type !== node.type) {
            return false
          }

          Object.entries(updatedNode.attrs).forEach(([key, value]) => {
            if (value == null || key === 'width' || key === 'height') {
              image.removeAttribute(key)
              return
            }
            image.setAttribute(key, String(value))
          })

          applyElementSize(image, parseDimension(updatedNode.attrs.width), parseDimension(updatedNode.attrs.height))
          return true
        },
        options: {
          min: {
            width: 60,
            height: 60,
          },
          className: {
            container: 'editor-resize-container',
            wrapper: 'editor-resize-wrapper',
            handle: 'editor-resize-handle',
            resizing: 'editor-resizing',
          },
        },
      })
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
  addNodeView() {
    const editor = this.editor

    function parseDimension(value: unknown): number | null {
      if (typeof value === 'number') {
        return Number.isFinite(value) && value > 0 ? value : null
      }

      if (typeof value === 'string' && value.trim() !== '') {
        const parsed = Number.parseFloat(value)
        return Number.isFinite(parsed) && parsed > 0 ? parsed : null
      }

      return null
    }

    function applyElementSize(element: HTMLElement, width: number | null, height: number | null) {
      if (width) {
        element.style.width = `${Math.round(width)}px`
      } else {
        element.style.removeProperty('width')
      }

      if (height) {
        element.style.height = `${Math.round(height)}px`
      } else {
        element.style.removeProperty('height')
      }
    }

    return ({ node, getPos, HTMLAttributes }) => {
      const video = document.createElement('video')

      Object.entries(HTMLAttributes).forEach(([key, value]) => {
        if (value == null || key === 'width' || key === 'height') {
          return
        }

        if (key === 'controls') {
          if (value) {
            video.setAttribute('controls', 'controls')
          }
          return
        }

        video.setAttribute(key, String(value))
      })

      if (!video.hasAttribute('controls')) {
        video.setAttribute('controls', 'controls')
      }
      video.style.display = 'block'
      video.style.maxWidth = '100%'
      applyElementSize(video, parseDimension(node.attrs.width), parseDimension(node.attrs.height))

      return new ResizableNodeView({
        editor,
        element: video,
        node,
        getPos,
        onResize: (width, height) => {
          applyElementSize(video, width, height)
        },
        onCommit: (width, height) => {
          const pos = getPos()
          if (pos === undefined) {
            return
          }

          editor.commands.updateAttributes('video', {
            width: Math.round(width),
            height: Math.round(height),
          })
        },
        onUpdate: (updatedNode) => {
          if (updatedNode.type !== node.type) {
            return false
          }

          Object.entries(updatedNode.attrs).forEach(([key, value]) => {
            if (key === 'width' || key === 'height') {
              return
            }

            if (key === 'controls') {
              if (value) {
                video.setAttribute('controls', 'controls')
              } else {
                video.removeAttribute('controls')
              }
              return
            }

            if (value == null) {
              video.removeAttribute(key)
              return
            }

            video.setAttribute(key, String(value))
          })

          applyElementSize(video, parseDimension(updatedNode.attrs.width), parseDimension(updatedNode.attrs.height))
          return true
        },
        options: {
          min: {
            width: 160,
            height: 90,
          },
          preserveAspectRatio: true,
          className: {
            container: 'editor-resize-container',
            wrapper: 'editor-resize-wrapper',
            handle: 'editor-resize-handle',
            resizing: 'editor-resizing',
          },
        },
      })
    }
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

export const TableExtension = Table.configure({
  resizable: true,
  allowTableNodeSelection: true,
})

export const TableRowExtension = TableRow

export const TableCellExtension = TableCell

export const TableHeaderExtension = TableHeader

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
