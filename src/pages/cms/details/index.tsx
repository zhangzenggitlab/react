import { ArrowLeftOutlined } from '@ant-design/icons'
import { Alert, Descriptions, Tag } from 'antd'
import { useNavigate, useParams } from 'react-router-dom'

import { Button, Editor, Panel } from '@/components'
import { cmsStatusTagMap, getChannelLabel, getCmsArticleById } from '../define'

export default function CmsDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const article = getCmsArticleById(id)

  if (!article) {
    return (
      <Panel>
        <Alert type="error" showIcon message="内容不存在或已删除" />
      </Panel>
    )
  }

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item
        title="内容详情"
        titleBlock
        rightNodes={
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/cms/content/list')}>
            返回列表
          </Button>
        }
      >
        <Descriptions
          bordered
          size="small"
          column={2}
          items={[
            { key: 'id', label: '编号', children: article.id },
            { key: 'title', label: '标题', children: article.title },
            { key: 'channel', label: '栏目', children: getChannelLabel(article.channel) },
            { key: 'author', label: '作者', children: article.author },
            { key: 'publishAt', label: '发布日期', children: article.publishAt },
            {
              key: 'status',
              label: '状态',
              children: <Tag color={article.status === 'published' ? 'success' : 'default'}>{cmsStatusTagMap[article.status]}</Tag>,
            },
            { key: 'top', label: '置顶', children: article.top ? '是' : '否' },
            { key: 'keywords', label: '关键词', children: article.keywords.length ? article.keywords.join('、') : '-' },
            { key: 'digest', label: '摘要', span: 2, children: article.digest || '-' },
          ]}
        />
      </Panel.Item>

      <Panel.Item title="正文内容" titleBlock>
        <div className="mt-2">
          <Editor content={article.content} readOnly />
        </div>
      </Panel.Item>
    </Panel>
  )
}
