import { Alert, Card, Divider, List, Space, Tag, Typography } from 'antd'
import type { ReactNode } from 'react'

import { Panel } from '@/components'

const { Title, Paragraph, Text } = Typography

const routeSnippet = `const routes: RouterConfig[] = [
  {
    title: '页面标题',
    name: 'page-name',
    path: '/page/path',
    component: () => import('@/pages/xxx'),
    meta: { sort: 10 }
  }
]`

const dialogSnippet = `import { BaseModal, Button } from '@/components'

type UserDialogOptions = {
  userId: string
}

// 定义一个弹窗组件，继承自 BaseModal
class UserDialog extends BaseModal<UserDialogOptions, { confirmed: boolean }, { userName: string }> {
  options = {
    title: '用户信息',
    width: 520,
    onOk: async () => {
      await $.api.user.update()
      return { confirmed: true }
    },
  }

  async beforeRender(options?: UserDialogOptions) {
    const res = await $.api.user.detail({ id: options?.userId })
    return { userName: res.name }
  }

  renderComponent(renderProps: UserDialogOptions & { userName: string }) {
    return <div>当前用户：{renderProps.userName}</div>
  }
}

const userDialog = new UserDialog()

// 使用方式
export default function DialogDemo() {
  return <Button onClick={() => userDialog.open({ userId: '1001' })}>打开 Dialog</Button>
}`

const baseFcSnippet = `type BeforeEnterParams = {
  id?: string
}

type UserDetailProps = {
  id: string
  user: UserItem
}

const UserDetail: BaseFc<BeforeEnterParams, UserDetailProps> = (props) => {
  const { user } = props

  return <div>用户名：{user.userName}</div>
}

UserDetail.beforeEnter = async ({ id }) => {
  const userId = Number(id)
  const pageData = await $.api.getUserList({})
  const user = pageData.list.find((item) => item.id === userId) ?? pageData.list[0]

  return {
    id: String(user.id),
    user,
  }
}

export default UserDetail`

const keywordSet = new Set(['const', 'type', 'interface', 'import', 'from', 'return'])
const tokenPattern =
  /(\/\/.*$)|('[^']*'|"[^"]*"|`[^`]*`)|\b(const|type|interface|import|from|return)\b|\b\d+\b|([{}()[\],.:])/gm

function renderCodeLine(line: string, lineIndex: number) {
  const nodes: ReactNode[] = []
  let lastIndex = 0

  for (const match of Array.from(line.matchAll(tokenPattern))) {
    const token = match[0]
    const start = match.index ?? 0

    if (start > lastIndex) {
      nodes.push(<span key={`plain-${lineIndex}-${start}`}>{line.slice(lastIndex, start)}</span>)
    }

    let color: string
    if (token.startsWith('//')) color = '#9ca3af'
    else if (token.startsWith("'") || token.startsWith('"') || token.startsWith('`')) color = '#0f766e'
    else if (keywordSet.has(token)) color = '#1d4ed8'
    else if (/^\d+$/.test(token)) color = '#9333ea'
    else color = '#6b7280'

    nodes.push(
      <span key={`token-${lineIndex}-${start}`} style={{ color }}>
        {token}
      </span>
    )

    lastIndex = start + token.length
  }

  if (lastIndex < line.length) {
    nodes.push(<span key={`tail-${lineIndex}`}>{line.slice(lastIndex)}</span>)
  }

  return (
    <div key={`line-${lineIndex}`} className="leading-6">
      {nodes.length ? nodes : ' '}
    </div>
  )
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      style={{
        margin: 0,
        borderRadius: 8,
        padding: 12,
        overflowX: 'auto',
        border: '1px solid #f1f5f9',
        background: '#f6f8fa',
        color: '#111827',
        fontSize: 13,
        fontFamily:
          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
      }}
    >
      {code.split('\n').map((line, index) => renderCodeLine(line, index))}
    </pre>
  )
}

const routeModules = [
  { label: '工作台', path: '@/pages/dashboard/routes.tsx' },
  { label: '个人页', path: '@/pages/account/routes.tsx' },
  { label: '日志管理', path: '@/pages/log/routes.tsx' },
  { label: '系统设置', path: '@/pages/setting/routes.tsx' },
  { label: '项目文档页', path: '@/pages/welcome/routes.tsx' },
]

const utilList = [
  {
    name: 'route-config.ts',
    description: '聚合全量路由、查找路由链、匹配路径，是菜单与路由同源的核心。',
  },
  {
    name: 'router.ts',
    description: '封装 useNavigate / usePreviewNavigate，统一普通跳转和抽屉预览跳转。',
  },
  {
    name: 'ant.ts',
    description: '提供 routeConvertAntdMenu、AntTableColumns 等 Ant Design 适配能力。',
  },
  {
    name: 'date.ts',
    description: '提供 formatDate，统一时间戳与日期格式输出。',
  },
  {
    name: 'tool.ts',
    description: '包含 debounce、enumToOptions、deleteObjNull 等高频工具方法。',
  },
]

const componentList = [
  {
    name: 'Panel',
    description: '页面分块容器，支持 Panel.Item 组合布局。',
  },
  {
    name: 'Table',
    description: '项目封装的表格组件，配合 $.utils.ant.AntTableColumns 使用。',
  },
  {
    name: 'FilterForm',
    description: '查询表单容器，内置搜索与重置交互。',
  },
  {
    name: 'Button / Modal / Drawer / Spin',
    description: '统一按钮、弹窗、抽屉、加载态风格。',
  },
  {
    name: 'Chart / AreaCity',
    description: '图表与地区级联等业务组件能力。',
  },
]

const devSteps = [
  {
    index: '1',
    description: '新增页面目录（例如：src/pages/example/index.tsx）。',
  },
  {
    index: '2',
    description: '在同目录新增 routes.tsx，声明 title/name/path/component。',
  },
  {
    index: '3',
    description: '如需菜单展示，保持 hideMenu 为空并设置合理 meta.sort。',
  },
  {
    index: '4',
    description: '若页面需要详情抽屉，可在父路由中声明 drawer，并在 children 中定义详情路由。',
  },
  {
    index: '5',
    description: '页面逻辑优先复用 $.hooks、$.api 与 @/components，减少重复代码。',
  },
]

export default function Welcome() {
  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item>
        <Title level={3} style={{ marginBottom: 8 }}>
          React Admin 项目教程文档
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          这个页面用于快速了解项目的目录职责、菜单路由配置方式、常用工具函数和组件能力，适合作为新成员上手入口。
        </Paragraph>
      </Panel.Item>

      <Panel.Item>
        <Alert
          type="info"
          showIcon
          message="核心设计：路由配置即菜单配置"
          description="项目通过 import.meta.glob 自动聚合 pages 下的 routes.tsx，然后一份配置同时驱动 react-router 和左侧菜单。"
        />
      </Panel.Item>

      <Panel.Item>
        <Title level={4}>1. 菜单与路由配置说明</Title>
        <Paragraph>
          主路由入口在 <Text code>src/router/router.tsx</Text>，通过 <Text code>getRouteConfigs()</Text>{' '}
          加载所有模块路由，再使用懒加载渲染页面组件。
        </Paragraph>
        <Card size="small" title="当前已聚合的模块路由文件">
          <Space wrap>
            {routeModules.map((item) => (
              <Tag key={item.path} color="blue">
                {item.label}: {item.path}
              </Tag>
            ))}
          </Space>
        </Card>
        <Divider />
        <Paragraph style={{ marginBottom: 8 }}>
          <Text strong>推荐路由配置模板：</Text>
        </Paragraph>
        <Card size="small">
          <CodeBlock code={routeSnippet} />
        </Card>
      </Panel.Item>

      <Panel.Item>
        <Title level={4}>2. 工具函数说明</Title>
        <List
          size="small"
          bordered
          dataSource={utilList}
          renderItem={(item) => (
            <List.Item style={{ padding: 8 }}>
              <div
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid #f1f5f9',
                  background: '#f6f8fa',
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  fontSize: 13,
                  color: '#374151',
                }}
              >
                <span style={{ color: '#111827' }}>{item.name}</span>
                <span style={{ color: '#9ca3af' }}>:</span> {item.description}
              </div>
            </List.Item>
          )}
        />
      </Panel.Item>

      <Panel.Item>
        <Title level={4}>3. 通用组件说明</Title>
        <List
          size="small"
          bordered
          dataSource={componentList}
          renderItem={(item) => (
            <List.Item style={{ padding: 8 }}>
              <div
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid #f1f5f9',
                  background: '#f6f8fa',
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  fontSize: 13,
                  color: '#374151',
                }}
              >
                <span style={{ color: '#111827' }}>{item.name}</span>
                <span style={{ color: '#9ca3af' }}>:</span> {item.description}
              </div>
            </List.Item>
          )}
        />
      </Panel.Item>

      <Panel.Item>
        <Title level={4}>4. 新增页面开发流程</Title>
        <List
          size="small"
          bordered
          dataSource={devSteps}
          renderItem={(item) => (
            <List.Item style={{ padding: 8 }}>
              <div
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 6,
                  border: '1px solid #f1f5f9',
                  background: '#f6f8fa',
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  fontSize: 13,
                  color: '#374151',
                }}
              >
                <span style={{ color: '#111827' }}>{item.index}</span>
                <span style={{ color: '#9ca3af' }}>. </span>
                {item.description}
              </div>
            </List.Item>
          )}
        />
      </Panel.Item>

      <Panel.Item>
        <Title level={4}>5. BaseFc.beforeEnter 用法教程</Title>
        <Paragraph>
          页面组件声明为 <Text code>BaseFc</Text> 后，可以挂载 <Text code>beforeEnter</Text>{' '}
          方法作为进入页面前的数据加载钩子。路由渲染时会先执行 <Text code>beforeEnter</Text>，
          等异步数据返回后，再把返回值展开成页面组件的 <Text code>props</Text>。
        </Paragraph>
        <Paragraph>
          <Text code>BaseFc&lt;B, P&gt;</Text> 的 <Text code>B</Text> 表示 <Text code>beforeEnter</Text>{' '}
          接收的参数类型，当前项目里主要来自路径参数；<Text code>P</Text> 表示{' '}
          <Text code>beforeEnter</Text> 返回的数据类型，页面可以直接从 <Text code>props</Text> 中读取。
        </Paragraph>
        <Card size="small" title="详情页示例">
          <CodeBlock code={baseFcSnippet} />
        </Card>
        <Alert
          className="mt-3"
          type="warning"
          showIcon
          message="注意"
          description="当前 LoadingPage 传给 beforeEnter 的是 useParams() 返回的路径参数，例如 /user/:id 中的 id；如果需要 query 参数，需要在 LoadingPage 中额外读取 location.search。"
        />
      </Panel.Item>

      <Panel.Item>
        <Title level={4}>6. Dialog（Modal）用法教程</Title>
        <Paragraph>
          复杂弹窗建议继承 <Text code>BaseModal</Text>，将弹窗配置、前置数据加载和内容渲染拆分到类中，页面里只调用{' '}
          <Text code>open()</Text>。
        </Paragraph>
        <Card size="small" title="基础示例">
          <CodeBlock code={dialogSnippet} />
        </Card>
      </Panel.Item>
    </Panel>
  )
}
