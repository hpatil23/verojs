import { css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { ThemedElement, type VeroTheme } from '@verojs/core';

const FONT_OPTIONS: Array<{ label: string; value: string }> = [
  {
    label: 'System UI',
    value:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  { label: 'Georgia (serif)', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Menlo (monospace)', value: "Menlo, Consolas, 'Courier New', monospace" },
];

/**
 * `<vero-settings-panel>` -- a live theme editor. Any `<vero-*>` component
 * on the page instantly reflects changes made here, since they all read
 * from the same shared `themeController` singleton (see `@verojs/core`).
 */
@customElement('vero-settings-panel')
export class VeroSettingsPanel extends ThemedElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--vero-font-family, sans-serif);
      color: var(--vero-color-text, #1a1d21);
      border: 1px solid var(--vero-color-border, #e5e7eb);
      border-radius: var(--vero-radius, 8px);
      background: var(--vero-color-background, #fff);
      padding: 16px;
      max-width: 320px;
      box-sizing: border-box;
    }
    h3 {
      margin: 0 0 12px;
      font-size: 14px;
      font-weight: 600;
    }
    .row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }
    label {
      font-size: 12px;
      color: var(--vero-color-muted, #6b7280);
      flex: 1;
    }
    input[type='color'] {
      width: 32px;
      height: 24px;
      padding: 0;
      border: 1px solid var(--vero-color-border, #e5e7eb);
      border-radius: 4px;
      background: none;
      cursor: pointer;
    }
    input[type='range'] {
      flex: 1;
      max-width: 120px;
    }
    select {
      flex: 1;
      max-width: 160px;
      font-size: 12px;
      padding: 2px 4px;
    }
    .palette {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .palette input[type='color'] {
      width: 22px;
      height: 22px;
    }
    button {
      width: 100%;
      margin-top: 4px;
      padding: 6px 10px;
      font-size: 12px;
      border-radius: var(--vero-radius, 8px);
      border: 1px solid var(--vero-color-border, #e5e7eb);
      background: transparent;
      color: var(--vero-color-text, #1a1d21);
      cursor: pointer;
    }
    button:hover {
      background: var(--vero-color-border, #e5e7eb);
    }
  `;

  private patch(partial: Partial<VeroTheme>) {
    this.themeController.update(partial);
  }

  private onColor(key: keyof VeroTheme) {
    return (event: Event) => {
      const value = (event.target as HTMLInputElement).value;
      this.patch({ [key]: value } as Partial<VeroTheme>);
    };
  }

  private onPaletteColor(index: number) {
    return (event: Event) => {
      const value = (event.target as HTMLInputElement).value;
      const palette = [...this.theme.palette];
      palette[index] = value;
      this.patch({ palette });
    };
  }

  private onFontFamily(event: Event) {
    this.patch({ fontFamily: (event.target as HTMLSelectElement).value });
  }

  private onRange(key: 'fontSizeBase' | 'spacingUnit' | 'radius') {
    return (event: Event) => {
      const value = (event.target as HTMLInputElement).value;
      this.patch({ [key]: `${value}px` } as Partial<VeroTheme>);
    };
  }

  render() {
    const theme = this.theme;
    const px = (value: string) => parseInt(value, 10) || 0;

    return html`
      <h3>Theme settings</h3>

      <div class="row">
        <label for="colorPrimary">Primary</label>
        <input
          id="colorPrimary"
          type="color"
          .value=${theme.colorPrimary}
          @input=${this.onColor('colorPrimary')}
        />
      </div>
      <div class="row">
        <label for="colorPositive">Positive</label>
        <input
          id="colorPositive"
          type="color"
          .value=${theme.colorPositive}
          @input=${this.onColor('colorPositive')}
        />
      </div>
      <div class="row">
        <label for="colorNegative">Negative</label>
        <input
          id="colorNegative"
          type="color"
          .value=${theme.colorNegative}
          @input=${this.onColor('colorNegative')}
        />
      </div>
      <div class="row">
        <label for="colorBackground">Background</label>
        <input
          id="colorBackground"
          type="color"
          .value=${theme.colorBackground}
          @input=${this.onColor('colorBackground')}
        />
      </div>
      <div class="row">
        <label for="colorText">Text</label>
        <input
          id="colorText"
          type="color"
          .value=${theme.colorText}
          @input=${this.onColor('colorText')}
        />
      </div>

      <div class="row">
        <label>Chart palette</label>
        <div class="palette">
          ${theme.palette.map(
            (color, i) => html`
              <input type="color" .value=${color} @input=${this.onPaletteColor(i)} />
            `,
          )}
        </div>
      </div>

      <div class="row">
        <label for="fontFamily">Font</label>
        <select id="fontFamily" @change=${this.onFontFamily}>
          ${FONT_OPTIONS.map(
            (opt) =>
              html`<option value=${opt.value} ?selected=${theme.fontFamily === opt.value}>
                ${opt.label}
              </option>`,
          )}
        </select>
      </div>

      <div class="row">
        <label for="fontSize">Font size (${theme.fontSizeBase})</label>
        <input
          id="fontSize"
          type="range"
          min="12"
          max="20"
          .value=${String(px(theme.fontSizeBase))}
          @input=${this.onRange('fontSizeBase')}
        />
      </div>

      <div class="row">
        <label for="spacing">Spacing (${theme.spacingUnit})</label>
        <input
          id="spacing"
          type="range"
          min="4"
          max="16"
          .value=${String(px(theme.spacingUnit))}
          @input=${this.onRange('spacingUnit')}
        />
      </div>

      <div class="row">
        <label for="radius">Corner radius (${theme.radius})</label>
        <input
          id="radius"
          type="range"
          min="0"
          max="24"
          .value=${String(px(theme.radius))}
          @input=${this.onRange('radius')}
        />
      </div>

      <button @click=${() => this.themeController.reset()}>Reset to defaults</button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vero-settings-panel': VeroSettingsPanel;
  }
}
