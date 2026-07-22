import { css, html, svg } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ThemedElement, createBandScale, createLinearScale, observeResize } from '@verojs/core';

export interface BarDatum {
  label: string;
  value: number;
}

const MARGIN = { top: 16, right: 12, bottom: 28, left: 40 };
const DEFAULT_HEIGHT = 240;

/**
 * `<vero-bar-chart>` -- a responsive, themeable D3+SVG bar chart.
 *
 * @example
 * ```js
 * const chart = document.querySelector('vero-bar-chart');
 * chart.data = [{ label: 'Jan', value: 120 }, { label: 'Feb', value: 98 }];
 * ```
 *
 * The chart re-measures itself via ResizeObserver, so it works well inside
 * fluid layouts -- just size the host element with CSS.
 */
@customElement('vero-bar-chart')
export class VeroBarChart extends ThemedElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: ${DEFAULT_HEIGHT}px;
      font-family: var(--vero-font-family, sans-serif);
      box-sizing: border-box;
    }
    .wrapper {
      width: 100%;
      height: 100%;
    }
    svg {
      display: block;
      overflow: visible;
    }
    .bar {
      transition: fill 0.15s ease;
    }
    .grid-line {
      stroke: var(--vero-color-border, #e5e7eb);
      stroke-width: 1;
    }
    .axis-label {
      fill: var(--vero-color-muted, #6b7280);
      font-size: 11px;
    }
    .title {
      fill: var(--vero-color-text, #1a1d21);
      font-size: 13px;
      font-weight: 600;
    }
  `;

  @property({ type: Array }) data: BarDatum[] = [];
  @property({ type: String }) chartTitle = '';

  @state() private _width = 480;
  @state() private _height = DEFAULT_HEIGHT;

  private _stopObserving: (() => void) | null = null;

  connectedCallback(): void {
    super.connectedCallback();
    this._stopObserving = observeResize(this, ({ width, height }) => {
      if (width > 0) this._width = width;
      if (height > 0) this._height = height;
    });
  }

  disconnectedCallback(): void {
    this._stopObserving?.();
    this._stopObserving = null;
    super.disconnectedCallback();
  }

  render() {
    const { data } = this;
    const width = this._width || 480;
    const height = this._height || DEFAULT_HEIGHT;
    const titleOffset = this.chartTitle ? 20 : 0;
    const plotTop = MARGIN.top + titleOffset;

    if (data.length === 0) {
      return html`<div class="wrapper"></div>`;
    }

    const xScale = createBandScale(
      data.map((d) => d.label),
      [MARGIN.left, width - MARGIN.right],
      0.25,
    );
    const yScale = createLinearScale(data.map((d) => d.value), [
      height - MARGIN.bottom,
      plotTop,
    ]);
    const palette = this.theme.palette.length ? this.theme.palette : [this.theme.colorPrimary];
    const ticks = yScale.ticks(4);
    const baseline = height - MARGIN.bottom;

    return html`
      <div class="wrapper">
        <svg viewBox="0 0 ${width} ${height}" width="100%" height="100%" role="img">
          ${this.chartTitle
            ? svg`<text class="title" x=${MARGIN.left} y=${16}>${this.chartTitle}</text>`
            : null}
          ${ticks.map(
            (tick) => svg`
              <line
                class="grid-line"
                x1=${MARGIN.left}
                x2=${width - MARGIN.right}
                y1=${yScale(tick)}
                y2=${yScale(tick)}
              />
              <text class="axis-label" x=${MARGIN.left - 8} y=${yScale(tick)} text-anchor="end" dy="0.32em">
                ${tick}
              </text>
            `,
          )}
          ${data.map((d, i) => {
            const barHeight = baseline - yScale(d.value);
            const x = xScale(d.label) ?? 0;
            return svg`
              <rect
                class="bar"
                x=${x}
                y=${yScale(d.value)}
                width=${xScale.bandwidth()}
                height=${Math.max(barHeight, 0)}
                fill=${palette[i % palette.length]}
                rx="3"
              />
              <text
                class="axis-label"
                x=${x + xScale.bandwidth() / 2}
                y=${baseline + 16}
                text-anchor="middle"
              >
                ${d.label}
              </text>
            `;
          })}
        </svg>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vero-bar-chart': VeroBarChart;
  }
}
