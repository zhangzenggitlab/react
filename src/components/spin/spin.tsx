import { Spin as AntSpin, type SpinProps as AntSpinProps } from 'antd'
import { clsx } from 'clsx'
import { LoadingOutlined } from '@ant-design/icons'

export type SpinProps = AntSpinProps & BaseComponent
export const Spin = (props: SpinProps) => {
  const { spinning = true, className = '', ...prop } = props
  return (
    <AntSpin indicator={<LoadingOutlined spin />} {...prop} className={clsx(className)}>
      {props.children}
    </AntSpin>
  )
}
