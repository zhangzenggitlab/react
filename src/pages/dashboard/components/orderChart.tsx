import { Chart } from '@/components'

export function OrderChart() {
  const color = '#1677ff'

  return (
    <Chart
      options={{
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
        },
        grid: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 30,
        },
        xAxis: [
          {
            type: 'category',
            data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            axisLine: {
              show: false, // 不显示坐标轴线
            },
            axisTick: {
              show: false, // 不显示坐标轴刻度线
            },
          },
        ],
        yAxis: [
          {
            type: 'value',
            show: false,
          },
        ],
        series: [
          {
            name: 'Direct',
            type: 'bar',
            barWidth: '60px',
            data: [10, 52, 200, 334, 390, 330, 220, 10, 52, 200, 334, 390, 330, 220],
            itemStyle: {
              normal: {
                opacity: 1,
                color: {
                  type: 'linear',
                  colorStops: [
                    // 0%处的颜色
                    {
                      offset: 0,
                      color,
                    },

                    {
                      offset: 1,
                      color,
                    },
                  ],
                },
              },
            },
          },
        ],
      }}
      style={{
        width: '100%',
        height: '300px',
      }}
    />
  )
}
