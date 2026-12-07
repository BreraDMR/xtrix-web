/** Minutes a chain of services takes: back to back, except that a parallel item runs together
 * with the one before it ("four hands"), so the group takes as long as its longest item. */
export function chainMinutes(items: { duration: number; parallel?: boolean }[]): number {
  let groupStart = 0
  let groupEnd = 0
  items.forEach((item, index) => {
    if (!(item.parallel && index > 0)) groupStart = groupEnd
    groupEnd = Math.max(groupEnd, groupStart + Math.max(0, item.duration))
  })
  return groupEnd
}
