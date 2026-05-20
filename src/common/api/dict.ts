import type { Dayjs } from 'dayjs'

export type DictStatusType = '0' | '1'

export type DictItem = {
  id: number
  name: string
  type: string
  status: DictStatusType
  remark?: string
  createTime: string
}

export type DictDataStatusType = '0' | '1'

export type DictDataItem = {
  id: number
  dictType: string
  label: string
  value: string
  sort: number
  status: DictDataStatusType
  remark?: string
  createTime: string
}

export type GetDictListParams = {
  name?: string
  type?: string
  status?: DictStatusType
  beginTime?: string
  endTime?: string
  page?: number
  pageSize?: number
}

export type SaveDictParams = {
  id?: number
  name: string
  type: string
  status: DictStatusType
  remark?: string
}

export type DictSearchFormValues = {
  name?: string
  type?: string
  status?: DictStatusType
  createTimeRange?: [Dayjs, Dayjs]
}

export type GetDictDataListParams = {
  dictType?: string
  label?: string
  value?: string
  status?: DictDataStatusType
  page?: number
  pageSize?: number
}

export type SaveDictDataParams = {
  id?: number
  dictType: string
  label: string
  value: string
  sort: number
  status: DictDataStatusType
  remark?: string
}

export type DictDataSearchFormValues = {
  label?: string
  value?: string
  status?: DictDataStatusType
}

let mockDicts: DictItem[] = [
  { id: 1, name: '用户性别', type: 'sys_user_sex', status: '0', remark: '用户性别列表', createTime: '2026-01-15 10:58:21' },
  { id: 2, name: '菜单状态', type: 'sys_show_hide', status: '0', remark: '菜单显示状态', createTime: '2026-01-16 10:58:21' },
  { id: 3, name: '系统开关', type: 'sys_normal_disable', status: '0', remark: '系统开关列表', createTime: '2026-02-18 10:58:21' },
  { id: 4, name: '任务状态', type: 'sys_job_status', status: '0', remark: '任务状态列表', createTime: '2026-03-01 10:58:21' },
  { id: 5, name: '任务分组', type: 'sys_job_group', status: '0', remark: '任务分组列表', createTime: '2026-03-08 10:58:21' },
  { id: 6, name: '系统是否', type: 'sys_yes_no', status: '0', remark: '系统是否列表', createTime: '2026-03-15 10:58:21' },
  { id: 7, name: '通知类型', type: 'sys_notice_type', status: '0', remark: '通知类型列表', createTime: '2026-03-25 10:58:21' },
  { id: 8, name: '通知状态', type: 'sys_notice_status', status: '1', remark: '通知状态列表', createTime: '2026-04-01 10:58:21' },
  { id: 9, name: '操作类型', type: 'sys_oper_type', status: '0', remark: '操作类型列表', createTime: '2026-04-12 10:58:21' },
  { id: 10, name: '系统状态', type: 'sys_common_status', status: '0', remark: '系统状态列表', createTime: '2026-05-01 10:58:21' },
]

let mockDictDataList: DictDataItem[] = [
  {
    id: 1,
    dictType: 'sys_user_sex',
    label: '男',
    value: '0',
    sort: 1,
    status: '0',
    remark: '性别男',
    createTime: '2026-01-18 10:58:21',
  },
  {
    id: 2,
    dictType: 'sys_user_sex',
    label: '女',
    value: '1',
    sort: 2,
    status: '0',
    remark: '性别女',
    createTime: '2026-01-20 10:58:21',
  },
  {
    id: 3,
    dictType: 'sys_user_sex',
    label: '未知',
    value: '2',
    sort: 3,
    status: '0',
    remark: '性别未知',
    createTime: '2026-01-30 10:58:21',
  },
  {
    id: 4,
    dictType: 'sys_show_hide',
    label: '显示',
    value: '0',
    sort: 1,
    status: '0',
    remark: '菜单显示',
    createTime: '2026-02-06 10:58:21',
  },
  {
    id: 5,
    dictType: 'sys_show_hide',
    label: '隐藏',
    value: '1',
    sort: 2,
    status: '0',
    remark: '菜单隐藏',
    createTime: '2026-02-06 11:10:21',
  },
  {
    id: 6,
    dictType: 'sys_yes_no',
    label: '是',
    value: 'Y',
    sort: 1,
    status: '0',
    remark: '系统是',
    createTime: '2026-03-15 10:58:21',
  },
  {
    id: 7,
    dictType: 'sys_yes_no',
    label: '否',
    value: 'N',
    sort: 2,
    status: '0',
    remark: '系统否',
    createTime: '2026-03-15 11:08:21',
  },
  {
    id: 8,
    dictType: 'sys_normal_disable',
    label: '正常',
    value: '0',
    sort: 1,
    status: '0',
    remark: '状态正常',
    createTime: '2026-02-18 10:58:21',
  },
  {
    id: 9,
    dictType: 'sys_normal_disable',
    label: '停用',
    value: '1',
    sort: 2,
    status: '1',
    remark: '状态停用',
    createTime: '2026-02-18 11:03:21',
  },
]

function isInDateRange(itemTime: string, beginTime?: string, endTime?: string): boolean {
  if (!beginTime && !endTime) return true
  const value = new Date(itemTime).getTime()
  if (Number.isNaN(value)) return false
  if (beginTime) {
    const begin = new Date(beginTime).getTime()
    if (!Number.isNaN(begin) && value < begin) return false
  }
  if (endTime) {
    const end = new Date(endTime).getTime()
    if (!Number.isNaN(end) && value > end) return false
  }
  return true
}

export async function getDictList(args: GetDictListParams = {}): Promise<RequestPage<DictItem>> {
  const { name, type, status, beginTime, endTime, page = 1, pageSize = 10 } = args
  const keywordName = name?.trim().toLowerCase()
  const keywordType = type?.trim().toLowerCase()

  const filtered = mockDicts.filter((item) => {
    const matchName = keywordName ? item.name.toLowerCase().includes(keywordName) : true
    const matchType = keywordType ? item.type.toLowerCase().includes(keywordType) : true
    const matchStatus = status ? item.status === status : true
    const matchDate = isInDateRange(item.createTime, beginTime, endTime)
    return matchName && matchType && matchStatus && matchDate
  })

  const start = (page - 1) * pageSize
  const list = filtered.slice(start, start + pageSize)

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        total: filtered.length,
        page,
        pageSize,
        list,
      })
    }, 300)
  })
}

export async function saveDict(args: SaveDictParams): Promise<DictItem> {
  if (typeof args.id === 'number') {
    const index = mockDicts.findIndex((item) => item.id === args.id)
    if (index > -1) {
      const current = mockDicts[index]
      const updated: DictItem = { ...current, ...args, remark: args.remark ?? '' }
      mockDicts = mockDicts.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockDicts.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const now = new Date()
  const created: DictItem = {
    id,
    name: args.name,
    type: args.type,
    status: args.status,
    remark: args.remark ?? '',
    createTime: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`,
  }
  mockDicts = [created, ...mockDicts]
  return Promise.resolve(created)
}

export async function deleteDict(args: { id: number }): Promise<boolean> {
  mockDicts = mockDicts.filter((item) => item.id !== args.id)
  return Promise.resolve(true)
}

export async function batchDeleteDict(args: { ids: number[] }): Promise<boolean> {
  const idSet = new Set(args.ids)
  mockDicts = mockDicts.filter((item) => !idSet.has(item.id))
  return Promise.resolve(true)
}

export async function getDictDataList(args: GetDictDataListParams = {}): Promise<RequestPage<DictDataItem>> {
  const { dictType, label, value, status, page = 1, pageSize = 10 } = args
  const keywordLabel = label?.trim().toLowerCase()
  const keywordValue = value?.trim().toLowerCase()
  const keywordType = dictType?.trim().toLowerCase()

  const filtered = mockDictDataList.filter((item) => {
    const matchType = keywordType ? item.dictType.toLowerCase() === keywordType : true
    const matchLabel = keywordLabel ? item.label.toLowerCase().includes(keywordLabel) : true
    const matchValue = keywordValue ? item.value.toLowerCase().includes(keywordValue) : true
    const matchStatus = status ? item.status === status : true
    return matchType && matchLabel && matchValue && matchStatus
  })

  const sorted = [...filtered].sort((a, b) => a.sort - b.sort)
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

export async function saveDictData(args: SaveDictDataParams): Promise<DictDataItem> {
  if (typeof args.id === 'number') {
    const index = mockDictDataList.findIndex((item) => item.id === args.id)
    if (index > -1) {
      const current = mockDictDataList[index]
      const updated: DictDataItem = { ...current, ...args, remark: args.remark ?? '' }
      mockDictDataList = mockDictDataList.map((item) => (item.id === args.id ? updated : item))
      return Promise.resolve(updated)
    }
  }

  const id = mockDictDataList.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const now = new Date()
  const created: DictDataItem = {
    id,
    dictType: args.dictType,
    label: args.label,
    value: args.value,
    sort: args.sort,
    status: args.status,
    remark: args.remark ?? '',
    createTime: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`,
  }
  mockDictDataList = [created, ...mockDictDataList]
  return Promise.resolve(created)
}

export async function deleteDictData(args: { id: number }): Promise<boolean> {
  mockDictDataList = mockDictDataList.filter((item) => item.id !== args.id)
  return Promise.resolve(true)
}

export async function batchDeleteDictData(args: { ids: number[] }): Promise<boolean> {
  const idSet = new Set(args.ids)
  mockDictDataList = mockDictDataList.filter((item) => !idSet.has(item.id))
  return Promise.resolve(true)
}
