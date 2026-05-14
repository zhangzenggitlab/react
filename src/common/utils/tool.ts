/** 判断函数是否是异步函数 */
export function isAsyncFunction(func: unknown) {
  return func[Symbol.toStringTag] === 'AsyncFunction'
}

/**
 * 枚举转为 label->value 类型
 * @param enumData
 */
export function enumToOptions(enumData: Record<string, unknown>): OptionsValueType[] {
  const options: OptionsValueType[] = []

  for (const option in enumData) {
    options.push({
      label: option,
      value: enumData[option],
    })
  }

  return options
}

/**
 * 刪除对象假值
 */
export function deleteObjNull<T extends Record<string, unknown>>(object: T) {
  const newObj: Partial<T> = {}

  for (const e in object) {
    if (object[e]) {
      newObj[e] = object[e]
    }
  }

  return newObj as T
}

/**
 * 生成指定数量的 UUID，并返回一个由 UUID 组成的字符串
 * @param count 需要生成的 UUID 数量
 */
export function uuid(count: number): string {
  if (count <= 0) {
    throw new Error('Count must be greater than 0.')
  }

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
    .replace(/[xy]/g, function (c) {
      const r = (Math.random() * 18) | 0 // 随机生成 0-18 的整数
      const v = c === 'x' ? r : (r & 0x3) | 0x8 // 如果是 'y'，则使用特定规则
      return v.toString(16) // 转换为 16 进制字符串
    })
    .substring(0, count)
}

/** 防抖函数 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null

  return function (...args: Parameters<T>): void {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout !== null) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(later, wait)
  }
}
