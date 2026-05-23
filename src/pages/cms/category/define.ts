import type { CategoryItem, CategoryStatusType } from '@/common/api/category'

export type CategoryFilterValuesType = {
  name?: string
  code?: string
  enable?: CategoryStatusType
}

export type CategoryFormValuesType = {
  id?: number
  name: string
  code: string
  parentId?: number | null
  permission?: string
  template?: string
  icon?: string
  image?: string
  description?: string
  seo?: string
  sort: number
  enable: CategoryStatusType
}

export type CategoryTreeNode = CategoryItem & {
  children?: CategoryTreeNode[]
}

export const categoryStatusOptions: { label: string; value: CategoryStatusType }[] = [
  { label: '启用', value: '0' },
  { label: '禁用', value: '1' },
]

export const initialCategoryFormValues: CategoryFormValuesType = {
  name: '',
  code: '',
  parentId: null,
  permission: '',
  template: '',
  icon: '',
  image: '',
  description: '',
  seo: '',
  sort: 0,
  enable: '0',
}

export type ParentCategoryTreeNodeType = {
  id: number
  name: string
  parentId: number | null
}

export function getParentCategoryTreeData(
  categories: CategoryItem[],
  options?: { excludeId?: number }
): ParentCategoryTreeNodeType[] {
  const excludeIds = new Set<number>()

  if (options?.excludeId !== undefined) {
    const collectDescendants = (parentId: number) => {
      categories.forEach((category) => {
        if (category.parentId === parentId && !excludeIds.has(category.id)) {
          excludeIds.add(category.id)
          collectDescendants(category.id)
        }
      })
    }

    excludeIds.add(options.excludeId)
    collectDescendants(options.excludeId)
  }

  return categories
    .filter((item) => !excludeIds.has(item.id))
    .map((item) => ({
      id: item.id,
      name: item.name,
      parentId: item.parentId,
    }))
}

export function buildCategoryTree(categories: CategoryItem[]): CategoryTreeNode[] {
  const map = new Map<number, CategoryTreeNode>()
  const roots: CategoryTreeNode[] = []

  categories.forEach((item) => {
    map.set(item.id, { ...item, children: [] })
  })

  map.forEach((item) => {
    if (item.parentId !== null && map.has(item.parentId)) {
      map.get(item.parentId)?.children?.push(item)
    } else {
      roots.push(item)
    }
  })

  const sortTree = (nodes: CategoryTreeNode[]) => {
    nodes.sort((a, b) => a.sort - b.sort || a.id - b.id)
    nodes.forEach((node) => {
      if (node.children && node.children.length > 0) {
        sortTree(node.children)
      } else {
        delete node.children
      }
    })
  }
  sortTree(roots)

  return roots
}
