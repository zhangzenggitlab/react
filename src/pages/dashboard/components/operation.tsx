import { Statistic, Tooltip, Divider, Progress } from 'antd'
import { ExclamationCircleOutlined, CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons'

export function Operation() {
  return (
    <div>
      <div className="flex justify-between">
        <Statistic title="运营活动效果" value={78} suffix={'%'} />

        <div>
          <Tooltip title="指标说明">
            <span className="cursor-pointer">
              <ExclamationCircleOutlined />
            </span>
          </Tooltip>
        </div>
      </div>
      <div
        className="flex items-center"
        style={{
          width: '100%',
          height: '80px',
        }}
      >
        <Progress percent={30} />
      </div>

      <Divider style={{ margin: 8 }} />
      <div className="text-sm flex gap-10 items-center">
        <span>
          周同比 12%
          <CaretUpOutlined style={{ color: 'red' }} className="ml-4" />
        </span>
        <span className="ml-20">
          日同比11%
          <span style={{ color: 'green' }} className="ml-4">
            <CaretDownOutlined />
          </span>
        </span>
      </div>
    </div>
  )
}
