import { Table as AntTable, type TableColumnProps as AntTableColumnProps, type TableProps as AntTableProps } from 'antd'

export interface TableProps<T extends object = Record<string, unknown>> extends AntTableProps<T> {
  key?: string
}

export interface TableColumnProps<T extends object = Record<string, unknown>> extends AntTableColumnProps<T> {
  key?: string
}

export const Table = <T extends object = Record<string, unknown>>(props: TableProps<T>) => {
  const { size = 'small', rowKey = 'id', ...prop } = props

  return <AntTable<T> scroll={{ x: 'max-content' }} size={size} rowKey={rowKey} {...prop} />
}
