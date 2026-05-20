import React from 'react'
import type { PaginationProps, TablePaginationConfig as AntTablePaginationConfig } from 'antd'

type RequestType = (...args: unknown[]) => Promise<unknown>

export interface PageProps extends PaginationProps {
  /** 立即执行传进来的函数 */
  immediate: boolean
}

interface TablePaginationConfig extends AntTablePaginationConfig {
  total: number
  pageSize: number
  onShowSizeChange: PaginationProps['onShowSizeChange']
  showTotal: PaginationProps['showTotal']
  onChange: PaginationProps['onShowSizeChange']
}

/**
 * 分页
 * @param requestFn 异步请求,加载数据
 // * @param config 配置
 */
export const usePagination = (requestFn: RequestType, config?: PageProps) => {
  const { immediate = true } = config ?? {}

  const showTotal: PaginationProps['showTotal'] = (total) => `共 ${total} 条`
  const onShowSizeChange: PaginationProps['onShowSizeChange'] = (current, size) => {
    setPage(current)
    setPageSize(size)
  }

  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(config?.pageSize ?? 20)
  const [total, setTotal] = React.useState(0)

  const pagination: TablePaginationConfig = {
    showSizeChanger: true,
    showQuickJumper: true,
    size: 'small',
    total,
    pageSize,
    current: page,
    onShowSizeChange: onShowSizeChange,
    showTotal,
    onChange: onShowSizeChange,
  }

  /** 重置按钮第一页 */
  function onReset() {
    setPage(1)
    requestFn?.()
  }

  /** 重置查询 */
  function onResetSearch() {
    setPage(1)
    requestFn?.()
  }

  /** 刷新 */
  function onRefresh() {
    requestFn?.()
  }

  React.useEffect(() => {
    if (immediate) {
      requestFn?.()
    }
  }, [immediate])

  return {
    page,
    pageSize,
    total,
    pagination,
    onReset,
    onRefresh,
    setTotal,
    onResetSearch,
  }
}
