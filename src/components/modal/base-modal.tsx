import React, { useEffect, useState } from 'react'
import { Spin } from '@/components/spin'

import { OpenModal } from '@/components/modal/open-modal'
import { type ModalProps } from '@/components'

type BaseModalContentProps<T extends BaseModalCreateOptions & Record<string, unknown>, B> = {
  modal: BaseModal<T, unknown, B>
  options?: T
  renderProps: BaseModalRenderProps<T>
}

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

// 挂载在 popup 树内，负责 beforeRender 与 loading（单例 BaseModal 实例上的 setState 不会触发此处更新）
// eslint-disable-next-line react-refresh/only-export-components
function BaseModalContent<T extends BaseModalCreateOptions & Record<string, unknown>, B>({
  modal,
  options,
  renderProps: initialRenderProps,
}: BaseModalContentProps<T, B>) {
  const [loading, setLoading] = useState(true)
  const [renderProps, setRenderProps] = useState<BaseModalRenderProps<T> & B>(
    initialRenderProps as BaseModalRenderProps<T> & B
  )

  useEffect(() => {
    modal
      ?.beforeRender(options)
      .then((res) => {
        const merged = { ...initialRenderProps, ...res } as BaseModalRenderProps<T> & B
        modal.renderProps = merged
        setRenderProps(merged)
      })
      .finally(() => setLoading(false))
    // 仅在弹窗打开时加载一次
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (loading) {
    return <Spin className="w-full h-full flex items-center justify-center" />
  }

  return <>{modal.renderComponent(renderProps)}</>
}

/**
 * 基础modal类
 * @param T 组件props类型
 * @param R `onOk` / `submit` 确认时 `resolve` 给 `open().then` 的值类型
 */
export abstract class BaseModal<
  T extends BaseModalCreateOptions & Record<string, unknown>,
  R = unknown,
  B = unknown,
> extends React.Component<unknown> {
  /** ant-design modal配置 */
  abstract options: BaseModelOptionsType

  /** 渲染组件props，包含beforeRender返回的数据 */
  renderProps!: BaseModalRenderProps<T> & B

  /** 渲染组件 */
  abstract renderComponent(renderProps: BaseModalRenderProps<T> & B): React.ReactNode

  /**
   *  打开modal前执行
   *  加载一些前置数据
   */
  abstract beforeRender(options?: T): Promise<B>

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
          >
            <BaseModalContent modal={this} options={options} renderProps={renderProps as BaseModalRenderProps<T>} />
          </OpenModal>
        ),
      })
    })
  }
}
