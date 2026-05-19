import { Modal, type BaseModelOptionsType } from '..'
import React from 'react'
import { type BaseModalCreateOptions, type BaseModalRenderProps } from './base-modal'

type OpenModalType<T extends BaseModalCreateOptions & Record<string, unknown>> = {
  /** modal标题 */
  title?: string
  /** ant-design modal配置 */
  options?: BaseModelOptionsType
  /** 渲染组件props */
  renderProps?: BaseModalRenderProps<T>
  /** 渲染组件 */
  render: (props: BaseModalRenderProps<T>) => React.ReactNode
  /** ok按钮回调 */
  resolve?: (...args: unknown[]) => unknown
}

export function OpenModal<T extends BaseModalCreateOptions & Record<string, unknown>>(props: OpenModalType<T>) {
  const { title, options, resolve = () => {}, renderProps = null } = props
  return (
    <Modal title={title} {...options} resolve={resolve}>
      {props?.render?.(renderProps)}
    </Modal>
  )
}
