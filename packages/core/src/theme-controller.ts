import { CSS_VAR_MAP, PALETTE_CSS_VAR_PREFIX, defaultTheme, type VeroTheme } from './theme.js';

export const VERO_THEME_CHANGE_EVENT = 'vero-theme-change';

/**
 * Holds the current verojs theme and keeps it in sync with CSS custom
 * properties on a target root element. Components can either:
 *  - style themselves purely with CSS `var(--vero-*)` (no JS needed), or
 *  - subscribe to changes and read `theme` directly (useful for D3/SVG fill
 *    colors, which can't be expressed as a single CSS property per series).
 *
 * A shared singleton (`themeController`) is exported so independent
 * <vero-*> elements on a page stay in sync without any wiring/context
 * provider -- CSS custom properties naturally pierce Shadow DOM boundaries,
 * and the singleton mirrors that at the JS level.
 */
export class ThemeController extends EventTarget {
  private _theme: VeroTheme;
  private _root: HTMLElement | null = null;

  constructor(initial: VeroTheme = defaultTheme) {
    super();
    this._theme = { ...initial, palette: [...initial.palette] };
  }

  get theme(): VeroTheme {
    return this._theme;
  }

  /** Attach a root element (defaults to `document.documentElement`) that
   * theme CSS variables get written to. Call this once, e.g. in the
   * playground/app bootstrap. */
  attach(root: HTMLElement = document.documentElement): void {
    this._root = root;
    this.applyToRoot();
  }

  /** Merge a partial theme patch into the current theme, update CSS
   * variables, and notify subscribers. */
  update(patch: Partial<VeroTheme>): void {
    this._theme = {
      ...this._theme,
      ...patch,
      palette: patch.palette ? [...patch.palette] : this._theme.palette,
    };
    this.applyToRoot();
    this.dispatchEvent(new CustomEvent(VERO_THEME_CHANGE_EVENT, { detail: this._theme }));
  }

  reset(): void {
    this.update(defaultTheme);
  }

  subscribe(callback: (theme: VeroTheme) => void): () => void {
    const handler = (event: Event) => callback((event as CustomEvent<VeroTheme>).detail);
    this.addEventListener(VERO_THEME_CHANGE_EVENT, handler);
    return () => this.removeEventListener(VERO_THEME_CHANGE_EVENT, handler);
  }

  private applyToRoot(): void {
    const root = this._root ?? (typeof document !== 'undefined' ? document.documentElement : null);
    if (!root) return;
    for (const [key, cssVar] of Object.entries(CSS_VAR_MAP)) {
      root.style.setProperty(cssVar, this._theme[key as keyof typeof CSS_VAR_MAP]);
    }
    this._theme.palette.forEach((color, i) => {
      root.style.setProperty(`${PALETTE_CSS_VAR_PREFIX}${i + 1}`, color);
    });
  }
}

/** Shared global instance used by all verojs components by default. */
export const themeController = new ThemeController();
