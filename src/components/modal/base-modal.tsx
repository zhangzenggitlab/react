import React from 'react'

import { OpenModal } from '@/components/modal/open-modal'
import { type ModalProps } from '@/components'

/**
 * modal配置（与ant-design配置一致）
 */
export interface BaseModelOptionsType extends ModalProps {
  title?: string
}

export type BaseModalCreateOptions = {
  /** ant-design modal配置 */
  modalOptions?: BaseModelOptionsType
}

export type BaseModalRenderProps<T extends BaseModalCreateOptions & Record<string, unknown>> = Omit<T, 'modalOptions'>

/**
 * 基础modal类
 * @param T 组件props类型
 * @param R `onOk` / `submit` 确认时 `resolve` 给 `open().then` 的值类型
 */
export abstract class BaseModal<T extends BaseModalCreateOptions & Record<string, unknown>, R = unknown> {
  /** ant-design modal配置 */
  abstract options: BaseModelOptionsType

  /** 渲染组件 */
  abstract render(renderProps: T): React.ReactNode

  /** 打开modal */
  async open(options?: T): Promise<R> {
    const { modalOptions, ...renderProps } = options ?? ({} as T)
    const mergedModalOptions = { ...this.options, ...(modalOptions ?? {}) }

    return new Promise((resolve) => {
      $.hooks.usePopup.create({
        children: (
          <OpenModal<T>
            title={this.options.title}
            options={mergedModalOptions}
            renderProps={renderProps as BaseModalRenderProps<T>}
            resolve={resolve}
            render={this.render.bind(this)}
          />
        ),
      })
    })
  }
}
