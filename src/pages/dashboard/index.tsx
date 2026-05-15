import React from 'react'
import { ExclamationCircleOutlined, CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons'
import { Statistic, Tooltip, Divider, DatePicker, List, Badge } from 'antd'

import { Panel, Table } from '@/components'
import { OrderChart, SalesChart, VisitsChart, Operation, SalesDoughnut } from './components'

export default function Dashboard(): React.JSX.Element {
  return (
    <Panel className="flex flex-col gap-6">
      <div className="flex gap-6 w-full">
        <Panel.Item className="w-full">
          <div className="flex justify-between">
            <Statistic title="总销售额" value={112893} prefix={'¥'} />
            <div>
              <Tooltip title="指标说明">
                <span className="cursor-pointer">
                  <ExclamationCircleOutlined />
                </span>
              </Tooltip>
            </div>
          </div>
          <div
            style={{
              width: '100%',
              height: '80px',
            }}
            className="flex items-center"
          >
            <div className="text-sm flex gap-2 items-center">
              <span>
                周同比 12%
                <CaretUpOutlined style={{ color: 'red' }} className="ml-4" />
              </span>
              <span>
                日同比11%
                <span style={{ color: '#52c41a' }} className="ml-4">
                  <CaretDownOutlined />
                </span>
              </span>
            </div>
          </div>
          <Divider style={{ margin: 8 }} />

          <div className="text-sm mt-2">日销售额￥12,423</div>
        </Panel.Item>
        <Panel.Item className="w-full">
          <SalesChart />
        </Panel.Item>
        <Panel.Item className="w-full">
          <VisitsChart />
        </Panel.Item>
        <Panel.Item className="w-full">
          <Operation />
        </Panel.Item>
      </div>

      <Panel.Item
        title="访问量"
        rightNodes={
          <div className="flex items-center gap-2">
            <span className="text-sm">今日</span> <span className="text-sm">本周</span>
            <span className="text-sm">本月</span> <span className="text-sm">今年</span>
            <DatePicker.RangePicker />
          </div>
        }
      >
        <Divider style={{ marginTop: 8 }} />
        <div className="flex">
          <div style={{ width: '70%', flexShrink: 0 }}>
            <OrderChart />
          </div>

          <div className="w-full">
            <div className="text-sm">门店销售额排名</div>
            <List
              className="w-full"
              dataSource={[
                { id: 1, address: '工专路 0 号店' },
                { id: 2, address: '工专路 0 号店' },
                { id: 3, address: '工专路 0 号店' },
                { id: 4, address: '工专路 0 号店' },
                { id: 5, address: '工专路 0 号店' },
                { id: 6, address: '工专路 0 号店' },
              ]}
              renderItem={(item, index) => (
                <List.Item key={item.id}>
                  <div className="flex justify-between w-full">
                    <span className="flex center-v gap-10">
                      <Badge count={index + 1} color="black" />
                      {item.address}
                    </span>
                    <span>323,234</span>
                  </div>
                </List.Item>
              )}
            />
          </div>
        </div>
      </Panel.Item>

      <div className="flex gap-6">
        <Panel.Item className=" w-full" title="线上热门搜索">
          <Divider style={{ marginTop: 8 }} />

          <Table
            dataSource={[
              { id: 1, address: '工专路 0 号店', user: 123, num: 12, type: 1 },
              { id: 2, address: '工专路 0 号店', user: 123, num: 32, type: 1 },
              { id: 3, address: '工专路 0 号店', user: 123, num: 43, type: 2 },
              { id: 4, address: '工专路 0 号店', user: 123, num: 45, type: 1 },
              { id: 5, address: '工专路 0 号店', user: 123, num: 56, type: 2 },
              { id: 6, address: '工专路 0 号店', user: 123, num: 76, type: 1 },
            ]}
            columns={[
              {
                dataIndex: 'id',
                title: '排名',
              },
              {
                dataIndex: 'address',
                title: '搜索关键词',
              },
              {
                dataIndex: 'user',
                title: '用户数',
              },
              {
                dataIndex: 'num',
                title: '周涨幅',
                render: (_, record) => {
                  return (
                    <>
                      {record.num}%{' '}
                      {record.type === 1 ? (
                        <CaretUpOutlined style={{ color: 'red' }} className="ml-4" />
                      ) : (
                        <CaretDownOutlined style={{ color: '#52c41a' }} />
                      )}
                    </>
                  )
                },
              },
            ]}
          />
        </Panel.Item>

        <Panel.Item className=" w-full" title="销售额类别占比">
          <SalesDoughnut />
        </Panel.Item>
      </div>
    </Panel>
  )
}
