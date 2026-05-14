/**
 * 日期格式化
 * @param dateStr
 * @param format
 */
export function formatDate(dateStr: number | Date, format: string = 'YYYY-MM-dd hh:mm:ss') {
  // 10位数时间戳需要转为13位
  if (typeof dateStr === 'number' && dateStr.toString().length === 10) {
    dateStr = dateStr * 1000
  }

  const date = new Date(dateStr)

  const map: Record<string, number> = {
    Y: date.getFullYear(), // 月份
    M: date.getMonth() + 1, // 月份
    d: date.getDate(), // 日
    h: date.getHours(), // 小时
    m: date.getMinutes(), // 分钟
    s: date.getSeconds(), // 秒
    q: Math.floor((date.getMonth() + 3) / 3), // 季度
    S: date.getMilliseconds(), // 毫秒
  }

  format = format.replace(/([YMdhmsqS])+/g, (all: string, t: string) => {
    const v = map[t]
    if (v !== undefined) {
      let value = String(v)
      if (all.length > 1) {
        value = '0' + value
        value = value.substring(value.length - all.length)
      }
      return value
    } else if (t === 'y') {
      return (date.getFullYear() + '').substring(4 - all.length)
    }
    return all
  })
  return format
}
