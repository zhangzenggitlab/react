export interface CustomEventOption {
  event?: 'route:menu'
  data?: Record<string, any>
}

/** 事件名 */
export type customEventName = 'route:menu'

/** 接收事件 */
export const useCustomeEvent = <T extends (...arg: any) => any>(event: customEventName, fn: T) => {
  window.addEventListener(event, fn)
}
