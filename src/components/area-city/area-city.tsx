import { Cascader, type CascaderProps } from 'antd'

import { city } from './city'

export type AreaCityProps = CascaderProps<unknown>

export function AreaCity(props: AreaCityProps) {
  return <Cascader showSearch multiple={false} {...props} options={city} />
}
