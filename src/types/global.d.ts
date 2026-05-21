import * as common from '@/common'
import type { JSX } from 'react/jsx-dev-runtime'
import type { RenderedCell } from '@rc-component/table/lib/interface'
import type { TableColumnType } from 'antd'

declare global {
  const $: typeof common

  const API_URL: string
  const TITLE: string
  const DESCRIPTION: string

  type OptionsValueType = {
    label: string
    value: unknown
  }

  /**
   * 路由配置
   * 定义的路由自动作为home的子路由
   */
  type RouterConfig = {
    /** 路由名称 */
    name: string
    /** 路由标题 */
    title: string
    /** 路由路径 */
    path: string
    /** 路由组件 */
    component?: () => Promise<RouteComponentModule>
    /** 路由图标 */
    icon?: React.ReactNode
    /** 子路由 */
    children?: RouterConfig[]
    /** 路由元信息 */
    meta?: RouterConfigMeta
    /** 支持抽屉形式打开的组件 */
    drawer?: DrawerProps[]
  }

  type RouteComponent = React.ComponentType<unknown>

  type RouteComponentModule = {
    default: RouteComponent
  }

  type RouterConfigMeta = {
    /** 是否显示面包屑（默认显示） */
    hideBreadcrumb?: boolean
    /** 是否显示侧边栏（默认显示） */
    hideAside?: boolean
    /** 是否在左侧菜单中隐藏（默认显示） */
    hideMenu?: boolean
    /** 是否显示加载中（默认显示） */
    loading?: 'skeleton' | 'spin'
    /** 排序 */
    sort?: number
    /** 权限码 */
    permissions?: string[] | string
    /** 是否是抽屉路由 */
    // isDrawer?: boolean
  }

  /**
   * 页面基类，需要loading前置数据时，需要实现beforeEnter方法
   */
  interface BaseFc<B = unknown, P = unknown> extends React.FC<P & B & BasePage> {
    /**
     * 在页面进入之前触发,用来加载页面前置数据
     * B => beforeEnter参数类型,如详情页需要传递id,之后查询详情,在异步函数调用结束之前不会显示组件(可用来做骨架屏或者loading)
     * P => 组件返回值，如详情页的详解接口查询完成，返回详情数据,可以直接通过props访
     */
    beforeEnter: (...args: B[]) => Promise<P>
  }

  /**
   * 页面基类
   */
  interface BasePage extends BaseComponent {
    title?: string | React.ReactNode | JSX.Element
    /** 路由对象 */
    router?: RouterConfig
  }

  /**
   * 组件基类
   */
  export interface BaseComponent {
    className?: string
    style?: React.CSSProperties
    children?: React.ReactNode
  }

  export interface AntTableColumnsProps<T = unknown> extends Omit<TableColumnType<T>, 'render'> {
    /**
     * 日期类型则进行格式化
     * date:完整显示
     * day：精确到天
     * year:精确到年
     * mouth:精确到月
     */
    valueType?: 'date' | 'day' | 'year' | 'mouth' | 'mm' | 'ss'
    render?: (value: unknown, record: T, index: number) => React.ReactNode | RenderedCell<T>
  }

  /** 抽屉 */
  export interface DrawerProps {
    /** 路由name */
    name: string
  }

  /** 分页接口类型 */
  type RequestPage<T = unknown> = {
    total: number
    page: number
    pageSize: number
    list: T[]
  }
}
