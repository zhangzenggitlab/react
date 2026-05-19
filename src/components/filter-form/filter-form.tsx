import React from 'react'
import clsx from 'clsx'
import { Form, type FormProps as AntFormProps } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { css } from '@emotion/css'

import { Button } from '@/components'
import { useAddEventListener } from '@/common/hooks/use-add-event-listener'

export interface FormProps extends AntFormProps {
  children?: React.ReactNode
  /** 查询按钮 */
  onSearch?: () => void
  /** 重置按钮 */
  onReset?: () => void
  /** 行高 */
  rowHeight?: number
}

const DEFINE = {
  rowHeight: 40,
}

export const FilterForm = (props: FormProps) => {
  const { rowHeight = DEFINE.rowHeight, children, onSearch = () => {}, onReset = () => {}, ...prop } = props
  const [collapsed, setCollapsed] = React.useState<boolean>(true)
  const [hidden, setHidden] = React.useState(false)
  const filterFormRef = React.useRef<HTMLDivElement>(null)

  useAddEventListener('resize', resize)

  function resize() {
    if (filterFormRef.current && filterFormRef.current?.scrollHeight > rowHeight) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  }

  React.useEffect(() => {
    resize()
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    prop.onKeyDown?.(e)
    if (e.defaultPrevented || e.key !== 'Enter') return
    const target = e.target as HTMLElement
    if (target.tagName === 'TEXTAREA' || target.tagName === 'BUTTON') return
    e.preventDefault()
    onSearch()
  }

  return (
    <div
      className={clsx(filterForm, 'flex justify-between overflow-hidden p-x-24 p-y-4 w-full relative ')}
      style={{ height: collapsed ? rowHeight + 'px' : 'auto' }}
      ref={filterFormRef}
    >
      <Form {...prop} className="filter-form flex gap-4 flex-wrap" onKeyDown={handleKeyDown}>
        {children}
      </Form>
      <div className={clsx(collapsed ? filterForm : 'absolute filter-form-control', 'flex gap-2')}>
        <Button
          type="primary"
          onClick={() => {
            onSearch?.()
          }}
        >
          查询
        </Button>
        <Button
          onClick={() => {
            props.form?.resetFields()
            onReset?.()
          }}
        >
          重置
        </Button>

        {hidden && (
          <Button
            type="link"
            onClick={() => {
              setCollapsed(!collapsed)
            }}
            className="filter-form-expand-btn"
          >
            {collapsed ? '展开' : '收起'}
            <DownOutlined
              className="filter-form-expand-icon"
              style={{
                transform: `rotate(${collapsed ? 0 : 180}deg)`,
                transition: 'transform 0.2s',
              }}
            />
          </Button>
        )}
      </div>
    </div>
  )
}

const filterForm = css`
  .filter-form-control {
    right: 24px;
    bottom: 4px;
  }

  .ant-form-item {
    margin-bottom: 0;
  }

  .ant-form-item:last-child {
    padding-right: 200px;
  }

  .filter-form-expand-btn {
    padding-inline: 0;
    display: inline-flex;
    align-items: center;
  }

  .filter-form-expand-icon {
    margin-left: 4px;
    font-size: 10px;
    color: #1677ff;
  }
`
