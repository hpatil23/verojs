import { expect, fixture, html } from '@open-wc/testing';
import { themeController } from '@verojs/core';
import './vero-settings-panel.js';
import type { VeroSettingsPanel } from './vero-settings-panel.js';

describe('vero-settings-panel', () => {
  afterEach(() => {
    themeController.reset();
  });

  it('updates the shared theme controller when a color input changes', async () => {
    const el = await fixture<VeroSettingsPanel>(html`<vero-settings-panel></vero-settings-panel>`);
    const input = el.shadowRoot!.querySelector<HTMLInputElement>('#colorPrimary')!;
    input.value = '#123456';
    input.dispatchEvent(new Event('input'));
    expect(themeController.theme.colorPrimary).to.equal('#123456');
  });

  it('resets the theme when the reset button is clicked', async () => {
    themeController.update({ colorPrimary: '#000000' });
    const el = await fixture<VeroSettingsPanel>(html`<vero-settings-panel></vero-settings-panel>`);
    const button = el.shadowRoot!.querySelector('button')!;
    button.click();
    expect(themeController.theme.colorPrimary).to.equal('#4361ee');
  });
});
