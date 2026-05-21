import { Button } from 'antd'
import type { Editor } from '../core/editor'

export function Leading(editor: Editor) {
  return (
    <Button
      onClick={() => {
        console.log(editor)
      }}
    >
      Leading
    </Button>
  )
}
