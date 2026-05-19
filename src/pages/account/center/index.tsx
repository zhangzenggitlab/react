import {
  BankOutlined,
  EnvironmentOutlined,
  LikeOutlined,
  MessageOutlined,
  PlusOutlined,
  StarOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { Avatar, Col, Divider, List, Row, Tabs, Tag } from 'antd'
import type { TabsProps } from 'antd'

import Logo from '@/assets/logo.svg'
import { Panel } from '@/components'

const currentUser = {
  name: 'Serati Ma',
  title: '海纳百川，有容乃大',
  group: '交互专家',
  department: '蚂蚁集团－某某某事业群－某某平台部－某某技术部－UCD',
  location: '浙江省杭州市',
  tags: ['很有想法的', '专注设计', '辣~', '大长腿', '川妹子', '海纳百川'],
  teams: ['科学搬砖组', '全组都是吴彦祖', '中二少女团', '程序员日常', '高逼格设计天团', '骗你来学计算机'],
}

const articleDescription =
  '段落示意：蚂蚁金服务设计平台 ant.design，用最小的工作量，无缝接入蚂蚁金服生态，提供跨越设计与开发的体验解决方案。'

const listData = [
  {
    id: '1',
    title: 'Alipay',
    publishAt: 'ant.design',
    tags: ['Ant Design', '设计语言', '蚂蚁金服'],
    owner: '付小小',
    updatedAt: '2020-05-10 20:09',
    star: 156,
    like: 156,
    message: 2,
  },
  {
    id: '2',
    title: 'Angular',
    publishAt: 'ant.design',
    tags: ['Ant Design', '设计语言', '蚂蚁金服'],
    owner: '曲丽丽',
    updatedAt: '2020-05-10 20:09',
    star: 156,
    like: 156,
    message: 2,
  },
  {
    id: '3',
    title: 'Ant Design',
    publishAt: 'ant.design',
    tags: ['Ant Design', '设计语言', '蚂蚁金服'],
    owner: '林东东',
    updatedAt: '2020-05-10 20:09',
    star: 156,
    like: 156,
    message: 2,
  },
  {
    id: '4',
    title: 'Ant Design Pro',
    publishAt: 'ant.design',
    tags: ['Ant Design', '设计语言', '蚂蚁金服'],
    owner: '周星星',
    updatedAt: '2020-05-10 20:09',
    star: 156,
    like: 156,
    message: 2,
  },
]

type ListItem = (typeof listData)[number]

function IconText({ icon, text }: { icon: React.ReactNode; text: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 text-[rgba(0,0,0,0.45)]">
      {icon}
      {text}
    </span>
  )
}

function ContentList({ data }: { data: ListItem[] }) {
  return (
    <List
      itemLayout="vertical"
      size="large"
      dataSource={data}
      renderItem={(item) => (
        <List.Item
          key={item.id}
          actions={[
            <IconText key="star" icon={<StarOutlined />} text={item.star} />,
            <IconText key="like" icon={<LikeOutlined />} text={item.like} />,
            <IconText key="message" icon={<MessageOutlined />} text={item.message} />,
          ]}
        >
          <List.Item.Meta
            title={<span className="font-medium text-[#1677ff]">{item.title}</span>}
            description={
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                <p className="m-0 text-[rgba(0,0,0,0.85)]">{articleDescription}</p>
                <div className="flex items-center gap-2 text-sm text-[rgba(0,0,0,0.65)]">
                  <Avatar size="small">{item.owner[0]}</Avatar>
                  <span>{item.owner}</span>
                  <span>发布在</span>
                  <span>{item.publishAt}</span>
                  <span>{item.updatedAt}</span>
                </div>
              </div>
            }
          />
        </List.Item>
      )}
    />
  )
}

const tabItems: TabsProps['items'] = [
  { key: 'articles', label: '文章 (8)', children: <ContentList data={listData} /> },
  { key: 'applications', label: '应用 (8)', children: <ContentList data={listData} /> },
  { key: 'projects', label: '项目 (8)', children: <ContentList data={listData} /> },
]

export default function AccountCenter(): React.JSX.Element {
  return (
    <Panel>
      <Row gutter={24}>
        <Col xs={24} lg={7}>
          <Panel.Item>
            <div className="flex flex-col items-center text-center">
              <Avatar size={104} src={Logo} />
              <div className="mt-4 text-xl font-semibold">{currentUser.name}</div>
              <div className="mt-1 text-[rgba(0,0,0,0.45)]">{currentUser.title}</div>
            </div>

            <Divider />

            <div className="flex flex-col gap-3">
              <div className="flex gap-2">
                <BankOutlined className="mt-1 text-[rgba(0,0,0,0.45)]" />
                <span>{currentUser.group}</span>
              </div>
              <div className="flex gap-2">
                <TeamOutlined className="mt-1 shrink-0 text-[rgba(0,0,0,0.45)]" />
                <span>{currentUser.department}</span>
              </div>
              <div className="flex gap-2">
                <EnvironmentOutlined className="mt-1 text-[rgba(0,0,0,0.45)]" />
                <span>{currentUser.location}</span>
              </div>
            </div>

            <Divider />

            <div>
              <div className="mb-3 font-medium">标签</div>
              <div className="flex flex-wrap gap-2">
                {currentUser.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
                <Tag className="cursor-pointer border-dashed">
                  <PlusOutlined /> 添加
                </Tag>
              </div>
            </div>

            <Divider />

            <div>
              <div className="mb-3 font-medium">团队</div>
              <div className="flex flex-col gap-3">
                {currentUser.teams.map((team) => (
                  <div key={team} className="flex items-center justify-between">
                    <span className="text-[rgba(0,0,0,0.88)]">{team}</span>
                    <span className="text-[rgba(0,0,0,0.45)]">查看</span>
                  </div>
                ))}
              </div>
            </div>
          </Panel.Item>
        </Col>

        <Col xs={24} lg={17}>
          <Panel.Item>
            <Tabs defaultActiveKey="articles" items={tabItems} />
          </Panel.Item>
        </Col>
      </Row>
    </Panel>
  )
}
