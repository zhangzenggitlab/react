import * as common from '@/common'
import type { JSX } from 'react/jsx-dev-runtime'

declare global {
  const $: typeof common

  const title: string
  const description: string

  type OptionsValueType = {
    label: string
    value: unknown
  }

  /**
   * 路由配置
   * 定义的路由自动作为home的子路由
   */
  type RouterConfig = {
    /** 路由标题 */
    title: string
    /** 路由路径 */
    path: string
    /** 路由组件 */
    component: Promise<{ default: React.FC }>
    /** 子路由 */
    children?: RouterConfig[]
  }

  interface BaseFc<B, P> extends React.FC<P & B & BasePage> {
    /**
     * 在页面进入之前触发,用来加载页面前置数据
     * B => beforeEnter参数类型,如详情页需要传递id,之后查询详情,在异步函数调用结束之前不会显示组件(可用来做骨架屏或者loading)
     * P => 组件返回值，如详情页的详解接口查询完成，返回详情数据,可以直接通过props访
     */
    beforeEnter?: (...args: B[]) => Promise<P>
  }

  /**
   * 页面基类
   */
  interface BasePage extends BaseComponent {
    title?: string | React.ReactNode | JSX.Element
    /** 路由对象 */
    router: RouterConfig
  }

  /**
   * 组件基类
   */
  export interface BaseComponent {
    className?: string
    style?: React.CSSProperties
    children?: JSX.Element | string | React.ReactNode

    [key: string]: unknown
  }
}
