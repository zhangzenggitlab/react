import { getSelectionFormat } from '@/components/editor/core/selection-format'
import type { Editor } from '@/components/editor/core/editor'
import { link } from '@/components/editor/svg'

import { ToolbarButton } from './toolbar-button'

function openLinkPrompt(editor: Editor) {
  const currentHref = editor.getAttributes('link').href as string | undefined
  const href = window.prompt('请输入链接地址', currentHref ?? 'https://')

  if (href === null) {
    return
  }

  if (href.trim() === '') {
    editor.chain().focus().unsetLink().run()
    return
  }

  editor.chain().focus().extendMarkRange('link').setLink({ href: href.trim() }).run()
}

export function Link(editor: Editor) {
  const format = getSelectionFormat(editor)

  return (
    <ToolbarButton
      active={Boolean(format.link.href)}
      icon={<img src={link.default} alt="link" className="w-4 h-4" />}
      title="链接"
      onClick={() => openLinkPrompt(editor)}
    />
  )
}
