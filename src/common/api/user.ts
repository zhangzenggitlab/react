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
  ...Array.from({ length: 50 }, (_, index): UserRowType => {
    const id = index + 4
    const day = String((index % 28) + 1).padStart(2, '0')
    const hour = String(8 + (index % 10)).padStart(2, '0')
    const minute = String((index * 7) % 60).padStart(2, '0')
    const second = String((index * 13) % 60).padStart(2, '0')

    return {
      id,
      name: `演示用户${String(index + 1).padStart(2, '0')}`,
      username: `demo_user_${String(index + 1).padStart(2, '0')}`,
      phone: `1360000${String(index + 1).padStart(4, '0')}`,
      mail: `demo_user_${String(index + 1).padStart(2, '0')}@example.com`,
      status: index % 2 === 0 ? '1' : '2',
      departmentId: [11, 12, 21, 22, 31][index % 5],
      createTime: `2026-05-${day} ${hour}:${minute}:${second}`,
      roles: [[1], [2], [3], [1, 2], [2, 3]][index % 5],
    }
  }),
]

export async function getUserList(args: unknown): Promise<RequestPage<UserRowType>> {
  console.log(args)
  return Promise.resolve({
    total: mockUsers.length,
    page: 1,
    pageSize: 10,
    list: mockUsers,
  })
}
