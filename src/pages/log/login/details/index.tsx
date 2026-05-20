import { Descriptions, Tag } from 'antd'

import { Panel } from '@/components'
import type { LoginLogItem, LoginLogStatusType } from '@/common/api/log'

type BeforeEnterParams = {
  id?: string
}

type LoginLogDetailsProps = {
  id: string
  log: LoginLogItem
}

const statusTagMap: Record<LoginLogStatusType, React.ReactNode> = {
  '0': <Tag color="success">成功</Tag>,
  '1': <Tag color="error">失败</Tag>,
  '2': <Tag color="default">退出</Tag>,
}

const LoginLogDetails: BaseFc<BeforeEnterParams, LoginLogDetailsProps> = (props) => {
  const { log } = props

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item title="基本信息" titleBlock>
        <div className="mt-2">
          <Descriptions
            bordered
            size="small"
            column={2}
            items={[
              { key: 'id', label: '访问编号', children: log.id },
              { key: 'loginTime', label: '登录时间', children: log.loginTime },
              { key: 'userName', label: '用户名称', children: log.userName || '-' },
              { key: 'status', label: '登录状态', children: statusTagMap[log.status] ?? '-' },
              { key: 'msg', label: '操作信息', span: 2, children: log.msg || '-' },
            ]}
          />
        </div>
      </Panel.Item>

      <Panel.Item title="客户端信息" titleBlock>
        <div className="mt-2">
          <Descriptions
            bordered
            size="small"
            column={2}
            items={[
              { key: 'ipaddr', label: '登录地址', children: log.ipaddr || '-' },
              { key: 'loginLocation', label: '登录地点', children: log.loginLocation || '-' },
              { key: 'browser', label: '浏览器', children: log.browser || '-' },
              { key: 'os', label: '操作系统', children: log.os || '-' },
            ]}
          />
        </div>
      </Panel.Item>
    </Panel>
  )
}

LoginLogDetails.beforeEnter = async ({ id }) => {
  const loginLogId = Number(id)
  const pageData = await $.api.getLoginLogList({ page: 1, pageSize: 200 })
  const fallback = pageData.list[0]
  if (!fallback) {
    throw new Error('登录日志不存在')
  }

  const log = pageData.list.find((item) => item.id === loginLogId) ?? fallback

  return {
    id: String(log.id),
    log,
  }
}

export default LoginLogDetails
