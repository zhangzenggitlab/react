import { fetchEventSource } from '@microsoft/fetch-event-source'

export type useFetchStreamProps = {
  url: string
  method?: string
  data: Record<string, unknown>
  headers?: Record<string, string>
  onMessage?: (data: unknown) => void
}

export function useFetchStream(props: useFetchStreamProps) {
  const { url, method = 'POST', data, headers, onMessage } = props

  const controller = new AbortController()

  fetchEventSource(url, {
    signal: controller.signal,
    headers: {
      token: sessionStorage.getItem('token') ?? '',
      Accept: 'text/event-stream',
      'Content-Type': 'application/json',
      ...headers,
    },
    method,
    body: JSON.stringify(data),
    onmessage(ev) {
      onMessage?.(JSON.parse(ev?.data))
    },
    onclose() {
      console.log('连接关闭')
    },
    onerror(err) {
      console.error('错误:', err)
      throw err // 抛出错误会停止重试
    },
  })

  return controller
}
