import type { TagStatusType } from '@/common/api/tag'

export type TagFilterValuesType = {
  tag?: string
  enable?: TagStatusType
}

export type TagFormValuesType = {
  id?: number
  tag: string
  color: string
  enable: TagStatusType
  isHot: boolean
  autoRecommend: boolean
  aggregatePage: boolean
}

export const tagStatusOptions: { label: string; value: TagStatusType }[] = [
  { label: '启用', value: '0' },
  { label: '禁用', value: '1' },
]

export const booleanOptions: { label: string; value: boolean }[] = [
  { label: '是', value: true },
  { label: '否', value: false },
]

export const colorOptions = [
  { label: 'blue', value: 'blue' },
  { label: 'geekblue', value: 'geekblue' },
  { label: 'purple', value: 'purple' },
  { label: 'cyan', value: 'cyan' },
  { label: 'green', value: 'green' },
  { label: 'gold', value: 'gold' },
  { label: 'magenta', value: 'magenta' },
  { label: 'red', value: 'red' },
]

export const initialTagFormValues: TagFormValuesType = {
  tag: '',
  color: 'blue',
  enable: '0',
  isHot: false,
  autoRecommend: false,
  aggregatePage: false,
}
