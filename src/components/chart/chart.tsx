import React from 'react'
import * as echarts from 'echarts'
import type { EChartsType } from 'echarts'

import { useAddEventListener } from '@/common/hooks/use-add-event-listener'
import clsx from 'clsx'

export interface ChartProps extends BaseComponent {
  /** 配置数据 */
  options: Record<string, unknown>
}

export function Chart(props: ChartProps) {
  const { className = '', style = {} } = props

  const chartRef = React.useRef<HTMLDivElement | null>(null)
  const chartInstanceRef = React.useRef<EChartsType | null>(null)

  const resize = React.useCallback(() => {
    chartInstanceRef.current?.resize()
  }, [])

  useAddEventListener('resize', resize)

  React.useEffect(() => {
    if (!chartRef.current) {
      return
    }
    chartInstanceRef.current = echarts.init(chartRef.current)

    return () => {
      chartInstanceRef.current?.dispose()
      chartInstanceRef.current = null
    }
  }, [])

  React.useEffect(() => {
    chartInstanceRef.current?.setOption(props.options)
  }, [props.options])

  return <div className={clsx(className, 'chart width height')} style={{ ...style }} ref={chartRef}></div>
}
