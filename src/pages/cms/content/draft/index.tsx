import { Empty } from 'antd'

import { Panel } from '@/components'

export default function CmsContentDraftPage() {
  return (
    <Panel>
      <Panel.Item title="草稿箱" titleBlock>
        <Empty description="草稿内容管理功能建设中" />
      </Panel.Item>
    </Panel>
  )
}
