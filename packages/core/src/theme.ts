/**
 * The shape of a verojs theme. Every scalar field maps 1:1 to a CSS custom
 * property (see CSS_VAR_MAP below) so that plain-CSS consumers can theme
 * components without touching JS, while D3-driven components can read the
 * same values directly from the ThemeController for canvas/SVG rendering.
 */
export interface VeroTheme {
  colorPrimary: string;
  colorPositive: string;
  colorNegative: string;
  colorText: string;
  colorMuted: string;
  colorBackground: string;
  colorBorder: string;
  /** Categorical palette used for multi-series charts. */
  palette: string[];
  fontFamily: string;
  fontSizeBase: string;
  spacingUnit: string;
  radius: string;
}

export const defaultTheme: VeroTheme = {
  colorPrimary: '#4361ee',
  colorPositive: '#2ea043',
  colorNegative: '#d1242f',
  colorText: '#1a1d21',
  colorMuted: '#6b7280',
  colorBackground: '#ffffff',
  colorBorder: '#e5e7eb',
  palette: ['#4361ee', '#3a0ca3', '#7209b7', '#f72585', '#4cc9f0', '#4895ef'],
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  fontSizeBase: '14px',
  spacingUnit: '8px',
  radius: '8px',
};

/** Maps scalar theme fields to their CSS custom property name. */
export const CSS_VAR_MAP: Record<
  Exclude<keyof VeroTheme, 'palette'>,
  string
> = {
  colorPrimary: '--vero-color-primary',
  colorPositive: '--vero-color-positive',
  colorNegative: '--vero-color-negative',
  colorText: '--vero-color-text',
  colorMuted: '--vero-color-muted',
  colorBackground: '--vero-color-background',
  colorBorder: '--vero-color-border',
  fontFamily: '--vero-font-family',
  fontSizeBase: '--vero-font-size-base',
  spacingUnit: '--vero-spacing-unit',
  radius: '--vero-radius',
};

export const PALETTE_CSS_VAR_PREFIX = '--vero-palette-';
