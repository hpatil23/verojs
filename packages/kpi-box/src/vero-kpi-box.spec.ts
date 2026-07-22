import { expect, fixture, html } from '@open-wc/testing';
import './vero-kpi-box.js';
import type { VeroKpiBox } from './vero-kpi-box.js';

describe('vero-kpi-box', () => {
  it('renders the label and formatted value', async () => {
    const el = await fixture<VeroKpiBox>(
      html`<vero-kpi-box value="12345" label="Monthly revenue" unit="$"></vero-kpi-box>`,
    );
    const shadow = el.shadowRoot!;
    expect(shadow.querySelector('.label')?.textContent).to.equal('Monthly revenue');
    expect(shadow.querySelector('.value')?.textContent?.trim()).to.equal('$12.3k');
  });

  it('shows an up trend by default when delta is positive', async () => {
    const el = await fixture<VeroKpiBox>(
      html`<vero-kpi-box value="100" delta="0.05"></vero-kpi-box>`,
    );
    const delta = el.shadowRoot!.querySelector('.delta');
    expect(delta?.getAttribute('data-trend')).to.equal('up');
  });

  it('flips trend coloring when invert-trend is set', async () => {
    const el = await fixture<VeroKpiBox>(
      html`<vero-kpi-box value="100" delta="0.05" invert-trend></vero-kpi-box>`,
    );
    const delta = el.shadowRoot!.querySelector('.delta');
    expect(delta?.getAttribute('data-trend')).to.equal('down');
  });
});
