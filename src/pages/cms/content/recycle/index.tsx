import { Empty } from 'antd'

import { Panel } from '@/components'

export default function CmsContentRecyclePage() {
  return (
    <Panel>
      <Panel.Item title="回收站" titleBlock>
        <Empty description="回收站管理功能建设中" />
      </Panel.Item>
    </Panel>
  )
}
