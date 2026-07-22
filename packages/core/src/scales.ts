import { scaleBand, scaleLinear, type ScaleBand, type ScaleLinear } from 'd3-scale';

/** A categorical (discrete) scale for bar/column x-axes. */
export function createBandScale(
  domain: string[],
  range: [number, number],
  padding = 0.2,
): ScaleBand<string> {
  return scaleBand<string>().domain(domain).range(range).padding(padding);
}

/** A linear scale for numeric axes, auto-including zero in the domain. */
export function createLinearScale(
  values: number[],
  range: [number, number],
  { includeZero = true }: { includeZero?: boolean } = {},
): ScaleLinear<number, number> {
  const max = Math.max(...values, includeZero ? 0 : -Infinity);
  const min = Math.min(...values, includeZero ? 0 : Infinity);
  return scaleLinear().domain([min, max]).nice().range(range);
}
