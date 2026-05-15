import { Statistic, Tooltip, Divider } from 'antd'
import { ExclamationCircleOutlined } from '@ant-design/icons'
import * as echarts from 'echarts'

import { Chart } from '@/components'

export function SalesChart() {
  const color = '#1FC5C5'

  return (
    <div>
      <div className="flex justify-between">
        <Statistic title="支付笔数" value={112893} prefix={'¥'} />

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
                backgroundColor: color,
              },
            },
          },
          series: [
            {
              data: [802, 932, 901, 934, 190, 1033, 130],
              type: 'line',
              color: color,
              smooth: true,
              showSymbol: false,
              areaStyle: {
                opacity: 0.8,
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: color,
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

      <div className="text-sm mt-2">转化率60%</div>
    </div>
  )
}
