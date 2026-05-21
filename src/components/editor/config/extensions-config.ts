import { Extension } from '@tiptap/core'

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
