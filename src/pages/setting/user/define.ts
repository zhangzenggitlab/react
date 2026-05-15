export type UserStatusType = '1' | '2'

export type UserRowType = {
  id: number
  name: string
  username: string
  phone: string
  mail: string
  status: UserStatusType
  departmentId: number
  createTime: string
  roles?: number[]
}

export type FilterValuesType = {
  name?: string
  username?: string
  phone?: string
  mail?: string
  status?: UserStatusType
  departmentId?: number
}

export type FilterColumnType = {
  label: string
  name: keyof FilterValuesType
  component: 'input' | 'select' | 'tree-select'
}

export type DepartmentNodeType = {
  id: number
  name: string
  parentId: number | null
}

export const statusOptions: { label: string; value: UserStatusType }[] = [
  { label: '启用', value: '1' },
  { label: '禁用', value: '2' },
]

export const filterColumns: FilterColumnType[] = [
  { label: '姓名', name: 'name', component: 'input' },
  { label: '账号', name: 'username', component: 'input' },
  { label: '手机号码', name: 'phone', component: 'input' },
  { label: '邮箱', name: 'mail', component: 'input' },
  { label: '状态', name: 'status', component: 'select' },
  { label: '公司/部门', name: 'departmentId', component: 'tree-select' },
]

export const departmentList: DepartmentNodeType[] = [
  { id: 1, name: '总公司', parentId: null },
  { id: 11, name: '研发部', parentId: 1 },
  { id: 12, name: '销售部', parentId: 1 },
  { id: 2, name: '华东分公司', parentId: null },
  { id: 21, name: '运营组', parentId: 2 },
]

export const mockUsers: UserRowType[] = [
  {
    id: 1,
    name: '张三',
    username: 'zhangsan',
    phone: '13800001111',
    mail: 'zhangsan@example.com',
    status: '1',
    departmentId: 11,
    createTime: '2026-05-01 09:30:20',
    roles: [1, 2],
  },
  {
    id: 2,
    name: '李四',
    username: 'lisi',
    phone: '13900002222',
    mail: 'lisi@example.com',
    status: '2',
    departmentId: 12,
    createTime: '2026-05-03 11:20:10',
    roles: [2],
  },
  {
    id: 3,
    name: '王五',
    username: 'wangwu',
    phone: '13700003333',
    mail: 'wangwu@example.com',
    status: '1',
    departmentId: 21,
    createTime: '2026-05-08 15:06:55',
    roles: [3],
  },
]
