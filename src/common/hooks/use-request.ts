import React from 'react'

import { tool } from '../utils'

type ConfigType = {
  /** 自动删除假值 */
  deleteNull?: boolean
}

/**
 * 请求
 * @param request 异步请求函数
 * @param defaultData 默认数据
 * @param defaultLoading 默认加载状态
 * @param config 配置
 * @returns
 */
export const useRequest = <TData, TArgs extends unknown[]>(
  request: (...args: TArgs) => Promise<TData>,
  defaultData: Partial<TData>,
  defaultLoading: boolean = false,
  config?: ConfigType
) => {
  const [data, setData] = React.useState<Partial<TData> | TData>(defaultData)
  const [loading, setLoading] = React.useState(defaultLoading)
  const [err, setErr] = React.useState<unknown>(undefined)

  async function fn(...args: TArgs): Promise<TData> {
    setLoading(true)

    let params = args
    if (config?.deleteNull && args.length === 1 && args[0] && typeof args[0] === 'object' && !Array.isArray(args[0])) {
      params = [tool.deleteObjNull(args[0] as Record<string, unknown>)] as unknown as TArgs
    }

    try {
      const res = await request(...params)
      setData(res)
      setErr(undefined)
      return res
    } catch (error) {
      setErr(error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return {
    getData: (...args: TArgs): Promise<TData> => fn(...args),
    data: data as TData,
    loading,
    err,
  }
}
