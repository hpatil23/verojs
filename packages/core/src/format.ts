import { format } from 'd3-format';

const compactFormatter = format('.3~s');

/** Formats a number compactly for KPI display, e.g. 12345 -> "12.3k". */
export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) return String(value);
  return compactFormatter(value).replace('G', 'B');
}

/** Formats a delta/trend value as a signed percentage, e.g. 0.042 -> "+4.2%". */
export function formatPercentDelta(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return String(value);
  const sign = value > 0 ? '+' : value < 0 ? '' : '\u00b1';
  return `${sign}${(value * 100).toFixed(digits)}%`;
}

export type Trend = 'up' | 'down' | 'flat';

export function trendFromDelta(value: number): Trend {
  if (value > 0) return 'up';
  if (value < 0) return 'down';
  return 'flat';
}
