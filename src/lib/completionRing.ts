export interface RingConfig {
  percentage: number   // 0–100
  size: number         // px diameter
  strokeWidth: number
}

export function getRingDashProps(config: RingConfig) {
  const r = (config.size - config.strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const dashOffset = circumference - (config.percentage / 100) * circumference
  return {
    r,
    circumference,
    dashOffset,
    cx: config.size / 2,
    cy: config.size / 2,
  }
}
