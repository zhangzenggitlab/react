import { Descriptions, Tag, message } from 'antd'

import { Button, Panel } from '@/components'
import type { OperLogBusinessType, OperLogItem } from '@/common/api/log'

type BeforeEnterParams = {
  id?: string
}

type OperLogDetailsProps = {
  id: string
  log: OperLogItem
}

const businessTypeLabelMap: Record<OperLogBusinessType, string> = {
  '0': '查询',
  '1': '新增',
  '2': '修改',
  '3': '删除',
  '4': '导入',
  '5': '导出',
}

const operatorDepartmentMap: Record<string, string> = {
  admin: '研发部门',
}

const OperLogDetails: BaseFc<BeforeEnterParams, OperLogDetailsProps> = (props) => {
  const { log } = props

  const operParamText = formatPayload(log.operParam, '(无数据)')
  const resultText = formatPayload(log.jsonResult, '(无数据)')
  const statusTag = log.status === '0' ? <Tag color="success">正常</Tag> : <Tag color="error">异常</Tag>
  const departmentName = operatorDepartmentMap[log.operName] ?? '-'

  async function onCopy(content: string) {
    try {
      await navigator.clipboard.writeText(content)
      message.success('复制成功')
    } catch (error) {
      console.error(error)
      message.error('复制失败，请手动复制')
    }
  }

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item title="基本信息" titleBlock>
        <div className="mt-2">
          <Descriptions
            bordered
            size="small"
            column={2}
            items={[
              { key: 'title', label: '操作模块', children: log.title },
              { key: 'businessType', label: '业务类型', children: businessTypeLabelMap[log.businessType] ?? '-' },
              { key: 'operTime', label: '操作时间', children: log.operTime },
              { key: 'status', label: '执行状态', children: statusTag },
            ]}
          />
        </div>
      </Panel.Item>

      <Panel.Item title="操作人员" titleBlock>
        <div className="mt-2">
          <Descriptions
            bordered
            size="small"
            column={2}
            items={[
              { key: 'operName', label: '操作人员', children: log.operName || '-' },
              { key: 'department', label: '所属部门', children: departmentName },
              { key: 'operIp', label: '操作地址', span: 2, children: `${log.operIp} ${log.operLocation}` },
            ]}
          />
        </div>
      </Panel.Item>

      <Panel.Item title="请求信息" titleBlock>
        <div className="mt-2">
          <Descriptions
            bordered
            size="small"
            column={1}
            items={[
              {
                key: 'url',
                label: '请求地址',
                children: (
                  <div className="flex items-center gap-2">
                    <Tag color="green" style={{ marginInlineEnd: 0 }}>
                      {log.requestMethod}
                    </Tag>
                    <span>{log.operUrl}</span>
                  </div>
                ),
              },
              { key: 'method', label: '操作方法', children: log.method || '-' },
              { key: 'costTime', label: '消耗时间', children: `${log.costTime} 毫秒` },
            ]}
          />
        </div>
      </Panel.Item>

      <Panel.Item
        title="请求参数"
        titleBlock
        rightNodes={
          <Button size="small" onClick={() => onCopy(operParamText)}>
            复制
          </Button>
        }
      >
        <CodeBlock content={operParamText} />
      </Panel.Item>

      <Panel.Item
        title="返回参数"
        titleBlock
        rightNodes={
          <Button size="small" onClick={() => onCopy(resultText)}>
            复制
          </Button>
        }
      >
        <CodeBlock content={resultText} />
      </Panel.Item>
    </Panel>
  )
}

OperLogDetails.beforeEnter = async ({ id }) => {
  const operLogId = Number(id)
  const pageData = await $.api.getOperLogList({ page: 1, pageSize: 200 })
  const fallback = pageData.list[0]
  if (!fallback) {
    throw new Error('操作日志不存在')
  }

  const log = pageData.list.find((item) => item.id === operLogId) ?? fallback

  return {
    id: String(log.id),
    log,
  }
}

function CodeBlock(props: { content: string }) {
  return (
    <div className="mt-2 rounded-md border border-[#f0f0f0] bg-[#fafafa] p-4">
      <pre className="m-0 whitespace-pre-wrap break-all text-[13px] leading-6 text-[rgba(0,0,0,0.88)]">
        {props.content}
      </pre>
    </div>
  )
}

function formatPayload(value: string | undefined, emptyText: string) {
  const trimmed = value?.trim()
  if (!trimmed) return emptyText

  try {
    const parsed = JSON.parse(trimmed) as unknown
    return JSON.stringify(parsed, null, 2)
  } catch {
    return trimmed
  }
}

export default OperLogDetails
