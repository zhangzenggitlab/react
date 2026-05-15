import { Statistic, Tooltip, Divider } from 'antd'
import { ExclamationCircleOutlined } from '@ant-design/icons'
import * as echarts from 'echarts'

import { Chart } from '@/components'

export function VisitsChart() {
  return (
    <div>
      <div className="flex justify-between">
        <Statistic title="访问量" value={112893} />

        <div>
          <Tooltip title="指标说明">
            <span className="cursor-pointer">
              <ExclamationCircleOutlined />
            </span>
          </Tooltip>
        </div>
      </div>
      <Chart
        options={{
          xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            boundaryGap: false,
          },
          yAxis: {
            type: 'value',
            show: false,
          },
          grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'cross',
              label: {
                backgroundColor: '#B288EA',
              },
            },
          },
          series: [
            {
              data: [82, 932, 91, 934, 190, 133, 130],
              type: 'line',
              color: '#B288EA',
              smooth: true,
              showSymbol: false,
              areaStyle: {
                opacity: 0.8,
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: '#B288EA',
                  },
                  {
                    offset: 1,
                    color: '#fff',
                  },
                ]),
              },
            },
          ],
        }}
        style={{
          width: '100%',
          height: '80px',
        }}
      />

      <Divider style={{ margin: 8 }} />

      <div className="text-sm mt-2">日访问量 12,423</div>
    </div>
  )
}
