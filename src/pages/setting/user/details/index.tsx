import { Alert, Descriptions, Tag } from 'antd'
import { EditOutlined } from '@ant-design/icons'

import { Button, Panel, Table } from '@/components'
import type { MenuItem } from '@/common/api/menu'
import type { UserRowType } from '@/common/api/user'
import { addDialog } from '../dialog/add-dialog'
import { departmentList } from '../define'

type BeforeEnterParams = {
  id?: string
}

type MenuPermissionRow = {
  id: number
  name: string
  path: string
  permission: string
  type: MenuItem['type']
  status: MenuItem['status']
  children?: MenuPermissionRow[]
}

type OperationRecord = {
  id: number
  operator: string
  action: string
  content: string
  operationTime: string
}

type UserDetailsProps = {
  id: string
  user: UserRowType
  menuPermissions: MenuPermissionRow[]
  operationRecords: OperationRecord[]
}

const roleNameMap: Record<number, string> = {
  1: '管理员',
  2: '普通用户',
  3: '访客',
}

const UserDetails: BaseFc<BeforeEnterParams, UserDetailsProps> = (props) => {
  const { user, menuPermissions, operationRecords } = props

  const departmentName = departmentList.find((item) => item.id === user.departmentId)?.name ?? '-'
  const statusTag = user.status === '1' ? <Tag color="success">正常</Tag> : <Tag color="error">停用</Tag>
  const roleNames = (user.roles ?? []).map((id) => roleNameMap[id] ?? `角色${id}`)
  const menuTypeSummary = countMenuType(menuPermissions)

  const menuColumns: AntTableColumnsProps<MenuPermissionRow>[] = [
    { dataIndex: 'name', title: '菜单名称' },
    { dataIndex: 'path', title: '菜单路径' },
    { dataIndex: 'permission', title: '权限标识' },
    {
      dataIndex: 'type',
      title: '类型',
      render: (value: unknown) => ((value as MenuItem['type']) === '1' ? '菜单' : '按钮'),
    },
    {
      dataIndex: 'status',
      title: '状态',
      render: (value: unknown) =>
        (value as MenuItem['status']) === '1' ? <Tag color="success">正常</Tag> : <Tag color="error">禁用</Tag>,
    },
  ]

  const operationColumns: AntTableColumnsProps<OperationRecord>[] = [
    { dataIndex: 'operator', title: '操作人' },
    { dataIndex: 'action', title: '操作类型' },
    { dataIndex: 'content', title: '操作内容' },
    { dataIndex: 'operationTime', title: '操作时间' },
  ]

  async function onEdit() {
    addDialog.open({
      initialValues: {
        name: user.name,
        username: user.username,
        phone: user.phone,
        mail: user.mail,
        status: user.status,
        departmentId: user.departmentId,
      },
    })
  }

  return (
    <Panel className="flex flex-col gap-4">
      <Panel.Item
        title="基础信息"
        titleBlock
        rightNodes={
          <div className="flex gap-2">
            <Button type="primary" size="small" icon={<EditOutlined />} onClick={onEdit}>
              编辑
            </Button>
          </div>
        }
      >
        <div className="mt-2">
          <Descriptions
            bordered
            size="small"
            column={2}
            className="mt-2"
            items={[
              { key: 'id', label: '用户编号', children: user.id },
              { key: 'createTime', label: '创建时间', children: user.createTime },
              { key: 'name', label: '姓名', children: user.name },
              { key: 'username', label: '账号', children: user.username },
              { key: 'phone', label: '手机号', children: user.phone },
              { key: 'mail', label: '邮箱', children: user.mail },
              { key: 'department', label: '公司/部门', children: departmentName },
              { key: 'status', label: '状态', children: statusTag },
              { key: 'roles', label: '角色', span: 2, children: roleNames.length ? roleNames.join('、') : '-' },
              { key: 'remark', label: '备注', span: 2, children: `${user.name}的账号详情信息` },
            ]}
          />
        </div>
      </Panel.Item>

      <Panel.Item title="数据权限" titleBlock>
        <div className="mt-2">
          <Alert showIcon type="info" message="根据角色设置的数据范围，用户可访问对应范围内的数据。" className="mt-3" />
          <Descriptions
            bordered
            size="small"
            column={1}
            items={[
              {
                key: 'dataScope',
                label: '数据范围',
                children: user.status === '1' ? '全部数据权限' : '仅本人数据权限',
              },
            ]}
          />
        </div>
      </Panel.Item>

      <Panel.Item title="菜单权限" titleBlock>
        <div className="mt-3 text-[rgba(0,0,0,0.65)]">
          已分配菜单权限（共 {countMenuNodes(menuPermissions)} 个节点，{menuTypeSummary.menuCount} 个菜单，
          {menuTypeSummary.buttonCount} 个按钮）
        </div>
        <Table<MenuPermissionRow>
          className="mt-2"
          columns={menuColumns}
          dataSource={menuPermissions}
          pagination={false}
          defaultExpandAllRows
        />
      </Panel.Item>

      <Panel.Item title="操作记录" titleBlock>
        <Table<OperationRecord>
          className="mt-3"
          columns={operationColumns}
          dataSource={operationRecords}
          pagination={{ total: operationRecords.length, pageSize: 10, showSizeChanger: true, showQuickJumper: true }}
        />
      </Panel.Item>
    </Panel>
  )
}

UserDetails.beforeEnter = async ({ id }) => {
  const userId = Number(id)
  const [userPage, menuPage] = await Promise.all([$.api.getUserList({}), $.api.getMenuList({ page: 1, pageSize: 200 })])

  const user = userPage.list.find((item) => item.id === userId) ?? userPage.list[0]
  const menuPermissions = buildMenuTree(menuPage.list)
  const operationRecords = buildOperationRecords(user)

  return {
    id: String(user.id),
    user,
    menuPermissions,
    operationRecords,
  }
}

function countMenuNodes(items: MenuPermissionRow[]): number {
  return items.reduce((sum, item) => sum + 1 + countMenuNodes(item.children ?? []), 0)
}

function countMenuType(items: MenuPermissionRow[]): { menuCount: number; buttonCount: number } {
  return items.reduce(
    (acc, item) => {
      if (item.type === '1') {
        acc.menuCount += 1
      } else {
        acc.buttonCount += 1
      }

      const childrenSummary = countMenuType(item.children ?? [])
      acc.menuCount += childrenSummary.menuCount
      acc.buttonCount += childrenSummary.buttonCount
      return acc
    },
    { menuCount: 0, buttonCount: 0 }
  )
}

function permissionToPath(permission: string): string {
  if (!permission) return '/'
  return `/${permission.replace(/:/g, '/')}`
}

function buildMenuTree(list: MenuItem[]): MenuPermissionRow[] {
  const idMap = new Map<number, MenuPermissionRow>()

  list.forEach((item) => {
    idMap.set(item.id, {
      id: item.id,
      name: item.name,
      path: permissionToPath(item.permission),
      permission: item.permission,
      type: item.type,
      status: item.status,
      children: [],
    })
  })

  const roots: MenuPermissionRow[] = []

  list.forEach((item) => {
    const current = idMap.get(item.id)
    if (!current) return

    if (item.parentId && idMap.has(item.parentId)) {
      idMap.get(item.parentId)?.children?.push(current)
      return
    }

    roots.push(current)
  })

  return roots.map(normalizeMenuNode)
}

function normalizeMenuNode(item: MenuPermissionRow): MenuPermissionRow {
  return {
    ...item,
    children: item.children?.length ? item.children.map(normalizeMenuNode) : undefined,
  }
}

function buildOperationRecords(user: UserRowType): OperationRecord[] {
  return [
    {
      id: 1,
      operator: user.name,
      action: '编辑',
      content: `修改用户【${user.name}】的基础信息`,
      operationTime: '2026-05-20 15:30:00',
    },
    {
      id: 2,
      operator: '系统管理员',
      action: '新增',
      content: `新增用户【${user.name}】`,
      operationTime: user.createTime,
    },
  ]
}

export default UserDetails
