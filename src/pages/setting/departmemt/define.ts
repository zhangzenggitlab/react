export type DepartmentRowType = {
  id: number
  name: string
  sort: number
  remark?: string
  parentId: number | null
  createTime: string
}

export type FilterValuesType = {
  name?: string
}

export type DepartmentFormValuesType = {
  id?: number
  name: string
  sort: number
  remark?: string
  parentId?: number | null
}

export const initialDepartmentFormValues: DepartmentFormValuesType = {
  name: '',
  sort: 0,
  remark: '',
  parentId: null,
}

export type ParentDepartmentTreeNodeType = {
  id: number
  name: string
  parentId: number | null
}

export function getParentDepartmentTreeData(
  departments: DepartmentRowType[],
  options?: { excludeId?: number }
): ParentDepartmentTreeNodeType[] {
  const excludeIds = new Set<number>()

  if (options?.excludeId !== undefined) {
    const collectDescendants = (parentId: number) => {
      departments.forEach((item) => {
        if (item.parentId === parentId && !excludeIds.has(item.id)) {
          excludeIds.add(item.id)
          collectDescendants(item.id)
        }
      })
    }

    excludeIds.add(options.excludeId)
    collectDescendants(options.excludeId)
  }

  return departments
    .filter((item) => !excludeIds.has(item.id))
    .map((item) => ({
      id: item.id,
      name: item.name,
      parentId: item.parentId,
    }))
}
