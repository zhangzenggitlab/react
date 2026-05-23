import type { CommentStatus } from '@/common/api/comment'

export type CommentFilterValuesType = {
  user?: string
  content?: string
  status?: CommentStatus
  ip?: string
}

export const commentStatusOptions: { label: string; value: CommentStatus }[] = [
  { label: '审核中', value: 'pending' },
  { label: '通过', value: 'approved' },
  { label: '已拒绝', value: 'rejected' },
]

export const commentStatusTagMap: Record<CommentStatus, { color: string; label: string }> = {
  pending: { color: 'processing', label: '审核中' },
  approved: { color: 'success', label: '通过' },
  rejected: { color: 'error', label: '已拒绝' },
}
