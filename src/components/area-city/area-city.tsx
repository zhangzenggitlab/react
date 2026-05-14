import { Cascader, CascaderProps } from 'antd'

import { city } from './city'

export type AreaCityProps = CascaderProps<any>

export function AreaCity(props: AreaCityProps) {
  return <Cascader showSearch {...props} options={city} />
}
