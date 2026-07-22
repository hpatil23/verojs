import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import {
  ThemedElement,
  formatCompactNumber,
  formatPercentDelta,
  trendFromDelta,
  type Trend,
} from '@verojs/core';

/**
 * `<vero-kpi-box>` -- a single themeable KPI ("big number") card.
 *
 * @example
 * ```html
 * <vero-kpi-box value="128400" label="Monthly revenue" delta="0.042" unit="$"></vero-kpi-box>
 * ```
 *
 * Attributes:
 *  - `value` (number, required)
 *  - `label` (string)
 *  - `unit` (string) -- prefix shown before the value, e.g. "$"
 *  - `delta` (number) -- fractional change, e.g. 0.042 for +4.2%
 *  - `invert-trend` (boolean) -- flips up/down coloring for "lower is better" KPIs
 *  - `compact` (boolean, default true) -- format large numbers as 12.3k / 4.2M
 */
@customElement('vero-kpi-box')
export class VeroKpiBox extends ThemedElement {
  static styles = css`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: calc(var(--vero-spacing-unit, 8px) * 0.5);
      padding: calc(var(--vero-spacing-unit, 8px) * 2);
      border: 1px solid var(--vero-color-border, #e5e7eb);
      border-radius: var(--vero-radius, 8px);
      background: var(--vero-color-background, #fff);
      font-family: var(--vero-font-family, sans-serif);
      color: var(--vero-color-text, #1a1d21);
      min-width: 160px;
      box-sizing: border-box;
    }
    .label {
      font-size: calc(var(--vero-font-size-base, 14px) * 0.9);
      color: var(--vero-color-muted, #6b7280);
      font-weight: 500;
    }
    .value-row {
      display: flex;
      align-items: baseline;
      gap: calc(var(--vero-spacing-unit, 8px) * 0.75);
    }
    .value {
      font-size: calc(var(--vero-font-size-base, 14px) * 2.2);
      font-weight: 700;
      line-height: 1;
    }
    .delta {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      font-size: calc(var(--vero-font-size-base, 14px) * 0.85);
      font-weight: 600;
    }
    .delta[data-trend='up'] {
      color: var(--vero-color-positive, #2ea043);
    }
    .delta[data-trend='down'] {
      color: var(--vero-color-negative, #d1242f);
    }
    .delta[data-trend='flat'] {
      color: var(--vero-color-muted, #6b7280);
    }
    .arrow {
      display: inline-block;
      transform-origin: center;
    }
    .arrow[data-trend='down'] {
      transform: rotate(180deg);
    }
    .arrow[data-trend='flat'] {
      transform: rotate(90deg);
    }
  `;

  @property({ type: Number }) value = 0;
  @property({ type: String }) label = '';
  @property({ type: String }) unit = '';
  @property({ type: Number }) delta: number | undefined;
  @property({ type: Boolean, attribute: 'invert-trend' }) invertTrend = false;
  @property({ type: Boolean }) compact = true;

  private get visualTrend(): Trend | null {
    if (this.delta === undefined) return null;
    const raw = trendFromDelta(this.delta);
    if (!this.invertTrend || raw === 'flat') return raw;
    return raw === 'up' ? 'down' : 'up';
  }

  render() {
    const formattedValue = this.compact ? formatCompactNumber(this.value) : this.value.toLocaleString();
    const trend = this.visualTrend;
    return html`
      <span class="label">${this.label}</span>
      <span class="value-row">
        <span class="value">${this.unit}${formattedValue}</span>
        ${this.delta !== undefined
          ? html`<span class="delta" data-trend=${trend ?? 'flat'}>
              <span class="arrow" data-trend=${trend ?? 'flat'}>&#9650;</span>
              ${formatPercentDelta(this.delta)}
            </span>`
          : null}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vero-kpi-box': VeroKpiBox;
  }
}
