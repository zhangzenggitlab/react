import React from 'react'
import type { JSX } from 'react/jsx-dev-runtime'

import { OpenModal } from '@/components/modal/open-modal'
import { type ModalProps } from '@/components'

/**
 * modal配置（与ant-design配置一致）
 */
export interface OptionsType extends ModalProps {
  title?: string
}

export abstract class BaseModal<T extends Record<string, unknown>> {
  props: T

  static modal = null

  abstract options: OptionsType

  abstract render(props?: T): React.FC<T> | JSX.Element | React.ReactNode

  abstract submit(): Promise<unknown>

  async create(options?: OptionsType & T) {
    this.props = options

    return new Promise((resolve) => {
      $.hooks.usePopup.create({
        children: (
          <OpenModal<T>
            render={this.render.bind(this)}
            title={this.options.title}
            options={this.options}
            renderProps={options}
            resolve={resolve}
          />
        ),
      })
    })
  }
}
