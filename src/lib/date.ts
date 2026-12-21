/**
 * 返回浏览器本地时区的日期键，格式为 YYYY-MM-DD。
 * 不能直接用 toISOString()：那是 UTC，东八区凌晨会差一天。
 */
export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** 把 YYYY-MM-DD 转成 UTC 毫秒，只用于计算日期差，避免夏令时影响。 */
export function dateKeyToUtcMs(dateKey: string): number {
  const [year, month, day] = dateKey.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export function daysBetween(startKey: string, endKey: string): number {
  const msPerDay = 24 * 60 * 60 * 1000
  return Math.round((dateKeyToUtcMs(endKey) - dateKeyToUtcMs(startKey)) / msPerDay)
}

export function formatShortDate(dateKey: string): string {
  return dateKey.slice(5).replace('-', '/')
}

export function formatDotDate(dateKey: string): string {
  return dateKey.replaceAll('-', '.')
}
