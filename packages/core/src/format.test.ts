import { describe, expect, it } from 'vitest';
import { formatCompactNumber, formatPercentDelta, trendFromDelta } from './format.js';

describe('formatCompactNumber', () => {
  it('formats thousands with a k suffix', () => {
    expect(formatCompactNumber(12345)).toBe('12.3k');
  });

  it('formats small numbers as-is', () => {
    expect(formatCompactNumber(42)).toBe('42');
  });

  it('formats millions with an M suffix', () => {
    expect(formatCompactNumber(2_500_000)).toBe('2.5M');
  });
});

describe('formatPercentDelta', () => {
  it('formats positive deltas with a leading plus', () => {
    expect(formatPercentDelta(0.042)).toBe('+4.2%');
  });

  it('formats negative deltas without a double sign', () => {
    expect(formatPercentDelta(-0.05)).toBe('-5.0%');
  });

  it('formats zero as plus-minus', () => {
    expect(formatPercentDelta(0)).toBe('\u00b10.0%');
  });
});

describe('trendFromDelta', () => {
  it('classifies positive, negative, and flat deltas', () => {
    expect(trendFromDelta(1)).toBe('up');
    expect(trendFromDelta(-1)).toBe('down');
    expect(trendFromDelta(0)).toBe('flat');
  });
});
