import { LitElement } from 'lit';
import { themeController, type ThemeController } from './theme-controller.js';
import type { VeroTheme } from './theme.js';

/**
 * Base class for all verojs Web Components. Subscribes to the shared
 * ThemeController so `this.theme` always reflects the live theme and
 * components re-render automatically when it changes (e.g. via
 * <vero-settings-panel>).
 */
export abstract class ThemedElement extends LitElement {
  /** Allow a consumer/test to inject a different controller instance. */
  protected themeController: ThemeController = themeController;
  private _unsubscribe: (() => void) | null = null;

  // Render into light DOM's stylesheet cascade too (CSS vars pierce shadow
  // DOM regardless, but keeping styles adoptable is useful for tooling).
  protected get theme(): VeroTheme {
    return this.themeController.theme;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._unsubscribe = this.themeController.subscribe(() => this.requestUpdate());
  }

  disconnectedCallback(): void {
    this._unsubscribe?.();
    this._unsubscribe = null;
    super.disconnectedCallback();
  }
}
