import { message } from 'antd'

export enum RequestCodeEnum {
  成功 = 200,
  错误 = 400,
  错误提示 = 500,
  账号未登录 = 401,
}

export interface FetchProps extends Omit<RequestInit, 'headers' | 'body'> {
  /** 请求地址 */
  url: string
  /** 请求头 */
  headers?: Record<string, unknown>
  /** body上传参数 */
  data?: object
  /** url参数 */
  params?: Record<string, unknown>
}

/** 响应数据 */
export interface ResponseData<T = unknown> {
  code: RequestCodeEnum
  data: T
  msg: string
}

/** fetch全局配置 */
export interface FetchGlobalConfig {
  /** 请求头 */
  headers?: FetchProps['headers']
  /** 错误码(需要弹出提示) */
  errCode?: number[]
  /** 成功码(当前code则直接放行，不做拦截) */
  successCode?: number[]
  /** 重定向到首页code */
  redirectCode?: number[]
  /** 系统异常如五百等服务端错误统一错误提示 */
  errMsg?: string
  /** 遇到重定向回调函数 */
  redirectFn?: () => void
}

/** 请求配置 */
let globalConfig: FetchGlobalConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
  errCode: [400, 403, 500],
  successCode: [200],
  redirectCode: [401],
  errMsg: '系统异常',
}

function buildUrl(url: string, params?: Record<string, unknown>) {
  if (!params) return url

  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value != null) search.append(key, String(value))
  }

  const query = search.toString()
  return query ? `${url}?${query}` : url
}

function buildHeaders(headers?: FetchProps['headers']): HeadersInit {
  return {
    ...globalConfig.headers,
    token: sessionStorage.getItem('token') || '',
    ...headers,
  } as HeadersInit
}

function showSystemError() {
  message.error(globalConfig.errMsg || '系统异常')
}

/** http请求函数 */
export async function request<T = unknown>(config: FetchProps): Promise<T> {
  const {
    url,
    mode = 'cors',
    method = 'GET',
    cache = 'default',
    credentials = 'omit',
    headers,
    redirect = 'follow',
    referrerPolicy = 'no-referrer-when-downgrade',
    data,
    params,
    ...rest
  } = config

  let response: Response

  try {
    response = await fetch(buildUrl(url, params), {
      method,
      mode,
      cache,
      credentials,
      headers: buildHeaders(headers),
      redirect,
      referrerPolicy,
      body: data && method !== 'GET' ? JSON.stringify(data) : undefined,
      ...rest,
    })
  } catch (err) {
    showSystemError()
    throw err
  }

  if (response.status !== 200 && response.status !== 201) {
    showSystemError()
    throw new Error(globalConfig.errMsg || '系统异常')
  }

  const res = (await response.json()) as ResponseData<T>
  const { code, msg } = res

  if (globalConfig.redirectCode?.includes(code)) {
    globalConfig.redirectFn?.()
    message.error(msg)
    throw res
  }

  if (globalConfig.errCode?.includes(code)) {
    message.error(msg)
    throw res
  }

  if (globalConfig.successCode?.includes(code)) {
    return res.data
  }

  return res as unknown as T
}

/** @deprecated 请使用 request，该函数不是 React Hook */
export const useFetch = request

/** 设置请求配置 */
export const setFetchGlobalConfig = (props: FetchGlobalConfig) => {
  globalConfig = { ...globalConfig, ...props }
}

export async function post<T>(url: string, props: Omit<FetchProps, 'url'> = {}): Promise<T> {
  return request<T>({ ...props, url, method: 'POST' })
}

export async function get<T>(url: string, props: Omit<FetchProps, 'url'> = {}): Promise<T> {
  return request<T>({ ...props, url, method: 'GET' })
}

export const http = {
  post,
  get,
}
