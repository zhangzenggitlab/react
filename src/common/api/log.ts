import type { Dayjs } from 'dayjs'

export type OperLogBusinessType = '0' | '1' | '2' | '3' | '4' | '5'
export type OperLogStatusType = '0' | '1'

export type OperLogItem = {
  id: number
  title: string
  businessType: OperLogBusinessType
  method: string
  requestMethod: string
  operName: string
  operIp: string
  operLocation: string
  operUrl: string
  operParam?: string
  jsonResult?: string
  status: OperLogStatusType
  costTime: number
  operTime: string
}

export type GetOperLogListParams = {
  title?: string
  businessType?: OperLogBusinessType
  operName?: string
  status?: OperLogStatusType
  beginTime?: string
  endTime?: string
  page?: number
  pageSize?: number
}

export type SaveOperLogParams = {
  id?: number
  title: string
  businessType: OperLogBusinessType
  method: string
  requestMethod: string
  operName: string
  operIp: string
  operLocation: string
  operUrl: string
  operParam?: string
  jsonResult?: string
  status: OperLogStatusType
  costTime: number
}

export type OperLogSearchFormValues = {
  title?: string
  businessType?: OperLogBusinessType
  operName?: string
  status?: OperLogStatusType
  operTimeRange?: [Dayjs, Dayjs]
}

let mockOperLogs: OperLogItem[] = [
  {
    id: 2667,
    title: '代码生成',
    businessType: '1',
    method: 'com.admin.system.controller.ToolController.add()',
    requestMethod: 'POST',
    operName: 'admin',
    operIp: '58.57.251.242',
    operLocation: '湖南省 长沙市',
    operUrl: '/tool/gen/add',
    operParam: '{"tableName":"sys_user"}',
    jsonResult: '{"code":200,"msg":"操作成功"}',
    status: '0',
    costTime: 12,
    operTime: '2026-05-20 20:39:22',
  },
  {
    id: 2666,
    title: '代码生成',
    businessType: '1',
    method: 'com.admin.system.controller.ToolController.edit()',
    requestMethod: 'PUT',
    operName: 'admin',
    operIp: '58.55.248.132',
    operLocation: '湖北省 武汉市',
    operUrl: '/tool/gen/edit',
    operParam: '{"tableId":27}',
    jsonResult: '{"code":200,"msg":"操作成功"}',
    status: '0',
    costTime: 31,
    operTime: '2026-05-20 19:21:53',
  },
  {
    id: 2665,
    title: '代码生成',
    businessType: '2',
    method: 'com.admin.system.controller.ToolController.remove()',
    requestMethod: 'DELETE',
    operName: 'admin',
    operIp: '223.74.90.163',
    operLocation: '广东省 广州市',
    operUrl: '/tool/gen/2665',
    operParam: '{"ids":[2665]}',
    jsonResult: '{"code":200,"msg":"操作成功"}',
    status: '0',
    costTime: 19,
    operTime: '2026-05-20 19:24:37',
  },
  {
    id: 2664,
    title: '代码生成',
    businessType: '3',
    method: 'com.admin.system.controller.ToolController.export()',
    requestMethod: 'POST',
    operName: 'admin',
    operIp: '117.29.174.170',
    operLocation: '四川省 成都市',
    operUrl: '/tool/gen/export',
    operParam: '{"pageNum":1}',
    jsonResult: '{"code":500,"msg":"导出失败"}',
    status: '1',
    costTime: 27,
    operTime: '2026-05-20 19:22:36',
  },
  {
    id: 2662,
    title: '代码生成',
    businessType: '0',
    method: 'com.admin.system.controller.ToolController.list()',
    requestMethod: 'GET',
    operName: 'admin',
    operIp: '58.55.246.168',
    operLocation: '湖北省 十堰市',
    operUrl: '/tool/gen/list',
    operParam: '{"pageNum":1,"pageSize":10}',
    jsonResult: '{"code":200,"msg":"查询成功"}',
    status: '0',
    costTime: 16,
    operTime: '2026-05-20 18:32:18',
  },
]

function formatDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(
    2,
    '0'
  )}:${String(date.getSeconds()).padStart(2, '0')}`
}

function inDateRange(value: string, beginTime?: string, endTime?: string) {
  if (!beginTime && !endTime) return true

  const targetTime = new Date(value).getTime()
  if (Number.isNaN(targetTime)) return false

  if (beginTime) {
    const begin = new Date(beginTime).getTime()
    if (!Number.isNaN(begin) && targetTime < begin) return false
  }
  if (endTime) {
    const end = new Date(endTime).getTime()
    if (!Number.isNaN(end) && targetTime > end) return false
  }
  return true
}

export async function getOperLogList(args: GetOperLogListParams = {}): Promise<RequestPage<OperLogItem>> {
  const { title, businessType, operName, status, beginTime, endTime, page = 1, pageSize = 10 } = args
  const titleKeyword = title?.trim().toLowerCase()
  const operNameKeyword = operName?.trim().toLowerCase()

  const filtered = mockOperLogs.filter((item) => {
    const matchTitle = titleKeyword ? item.title.toLowerCase().includes(titleKeyword) : true
    const matchBusinessType = businessType ? item.businessType === businessType : true
    const matchOperName = operNameKeyword ? item.operName.toLowerCase().includes(operNameKeyword) : true
    const matchStatus = status ? item.status === status : true
    const matchDate = inDateRange(item.operTime, beginTime, endTime)
    return matchTitle && matchBusinessType && matchOperName && matchStatus && matchDate
  })

  const sorted = [...filtered].sort((a, b) => new Date(b.operTime).getTime() - new Date(a.operTime).getTime())
  const start = (page - 1) * pageSize
  const list = sorted.slice(start, start + pageSize)

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        total: sorted.length,
        page,
        pageSize,
        list,
      })
    }, 300)
  })
}

export async function saveOperLog(args: SaveOperLogParams): Promise<OperLogItem> {
  if (typeof args.id === 'number') {
    const current = mockOperLogs.find((item) => item.id === args.id)
    if (current) {
      const updated: OperLogItem = {
        ...current,
        ...args,
        operParam: args.operParam ?? '',
        jsonResult: args.jsonResult ?? '',
      }
      mockOperLogs = mockOperLogs.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockOperLogs.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: OperLogItem = {
    id,
    title: args.title,
    businessType: args.businessType,
    method: args.method,
    requestMethod: args.requestMethod,
    operName: args.operName,
    operIp: args.operIp,
    operLocation: args.operLocation,
    operUrl: args.operUrl,
    operParam: args.operParam ?? '',
    jsonResult: args.jsonResult ?? '',
    status: args.status,
    costTime: args.costTime,
    operTime: formatDate(new Date()),
  }
  mockOperLogs = [created, ...mockOperLogs]
  return Promise.resolve(created)
}

export async function deleteOperLog(args: { id: number }): Promise<boolean> {
  mockOperLogs = mockOperLogs.filter((item) => item.id !== args.id)
  return Promise.resolve(true)
}

export async function batchDeleteOperLog(args: { ids: number[] }): Promise<boolean> {
  const idSet = new Set(args.ids)
  mockOperLogs = mockOperLogs.filter((item) => !idSet.has(item.id))
  return Promise.resolve(true)
}

export type LoginLogStatusType = '0' | '1' | '2'

export type LoginLogItem = {
  id: number
  userName: string
  ipaddr: string
  loginLocation: string
  browser: string
  os: string
  status: LoginLogStatusType
  msg: string
  loginTime: string
}

export type GetLoginLogListParams = {
  userName?: string
  ipaddr?: string
  status?: LoginLogStatusType
  beginTime?: string
  endTime?: string
  page?: number
  pageSize?: number
}

export type LoginLogSearchFormValues = {
  userName?: string
  ipaddr?: string
  status?: LoginLogStatusType
  loginTimeRange?: [Dayjs, Dayjs]
}

let mockLoginLogs: LoginLogItem[] = [
  {
    id: 30448,
    userName: '莫白客',
    ipaddr: '138.2.15.134',
    loginLocation: 'Tokyo, 日本',
    browser: 'Chrome 145',
    os: 'Windows 10',
    status: '1',
    msg: '验证码已失效',
    loginTime: '2026-04-02 04:02:49',
  },
  {
    id: 30449,
    userName: '杨小西',
    ipaddr: '138.2.15.134',
    loginLocation: 'Tokyo, 日本',
    browser: 'Chrome 145',
    os: 'Windows 10',
    status: '0',
    msg: '用户不存在/密码错误',
    loginTime: '2026-04-02 04:02:50',
  },
  {
    id: 30679,
    userName: '爱拉伯',
    ipaddr: '133.98.15.134',
    loginLocation: 'Tokyo, 日本',
    browser: 'Chrome 145',
    os: 'Windows 10',
    status: '2',
    msg: '退出登录',
    loginTime: '2026-04-09 04:09:58',
  },
  {
    id: 30851,
    userName: '黄加雨',
    ipaddr: '138.2.18.134',
    loginLocation: 'Tokyo, 日本',
    browser: 'Chrome 149',
    os: 'Windows 10',
    status: '0',
    msg: '用户不存在/密码错误',
    loginTime: '2026-04-12 04:12:39',
  },
  {
    id: 32386,
    userName: '何佳时',
    ipaddr: '111.40.50.68',
    loginLocation: '黑龙江 齐齐哈尔',
    browser: 'Edge 118',
    os: 'Windows >=10',
    status: '1',
    msg: '用户不存在/验证码错误',
    loginTime: '2026-04-22 11:23:00',
  },
  {
    id: 32387,
    userName: '阿的芬',
    ipaddr: '111.40.50.68',
    loginLocation: '黑龙江 齐齐哈尔',
    browser: 'Edge 118',
    os: 'Windows >=10',
    status: '0',
    msg: '账户已登录',
    loginTime: '2026-04-22 11:23:05',
  },
  {
    id: 32388,
    userName: '付百问',
    ipaddr: '111.40.50.68',
    loginLocation: '黑龙江 齐齐哈尔',
    browser: 'Edge 118',
    os: 'Windows >=10',
    status: '1',
    msg: '用户不存在/验证码错误',
    loginTime: '2026-04-22 11:23:10',
  },
  {
    id: 32389,
    userName: '何同',
    ipaddr: '111.40.50.68',
    loginLocation: '黑龙江 齐齐哈尔',
    browser: 'Edge 118',
    os: 'Windows >=10',
    status: '0',
    msg: '用户不存在/验证码错误',
    loginTime: '2026-04-22 11:23:31',
  },
  {
    id: 32390,
    userName: '李阿白',
    ipaddr: '111.40.50.68',
    loginLocation: '黑龙江 齐齐哈尔',
    browser: 'Edge 118',
    os: 'Windows >=10',
    status: '2',
    msg: '用户不存在/验证码错误',
    loginTime: '2026-04-22 11:23:57',
  },
]

export async function getLoginLogList(args: GetLoginLogListParams = {}): Promise<RequestPage<LoginLogItem>> {
  const { userName, ipaddr, status, beginTime, endTime, page = 1, pageSize = 10 } = args
  const userNameKeyword = userName?.trim().toLowerCase()
  const ipaddrKeyword = ipaddr?.trim().toLowerCase()

  const filtered = mockLoginLogs.filter((item) => {
    const matchUserName = userNameKeyword ? item.userName.toLowerCase().includes(userNameKeyword) : true
    const matchIpaddr = ipaddrKeyword ? item.ipaddr.toLowerCase().includes(ipaddrKeyword) : true
    const matchStatus = status ? item.status === status : true
    const matchDate = inDateRange(item.loginTime, beginTime, endTime)
    return matchUserName && matchIpaddr && matchStatus && matchDate
  })

  const sorted = [...filtered].sort((a, b) => new Date(b.loginTime).getTime() - new Date(a.loginTime).getTime())
  const start = (page - 1) * pageSize
  const list = sorted.slice(start, start + pageSize)

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        total: sorted.length,
        page,
        pageSize,
        list,
      })
    }, 300)
  })
}

export async function deleteLoginLog(args: { id: number }): Promise<boolean> {
  mockLoginLogs = mockLoginLogs.filter((item) => item.id !== args.id)
  return Promise.resolve(true)
}

export async function batchDeleteLoginLog(args: { ids: number[] }): Promise<boolean> {
  const idSet = new Set(args.ids)
  mockLoginLogs = mockLoginLogs.filter((item) => !idSet.has(item.id))
  return Promise.resolve(true)
}
