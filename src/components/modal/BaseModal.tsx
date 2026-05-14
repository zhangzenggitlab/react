import React from 'react'

import { ModalProps } from '../../components'
import { OpenModal } from '../../components/modal/open-modal'
import { usePopup } from '../../hooks'

/**
 * modal配置（与ant-design配置一致）
 */
export interface OptionsType extends ModalProps {
  title?: string
}

export abstract class BaseModal<T extends Record<string, any>> {
  abstract options: OptionsType

  abstract render: React.FC<T>

  props? = {} as T

  async submit(): Promise<any> {}

  async open(options?: OptionsType & T) {
    this.props = options

    return new Promise((resolve) => {
      usePopup.create({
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
