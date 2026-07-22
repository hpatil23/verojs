import { expect, fixture, html } from '@open-wc/testing';
import './vero-bar-chart.js';
import type { VeroBarChart } from './vero-bar-chart.js';

describe('vero-bar-chart', () => {
  it('renders one bar per data point', async () => {
    const el = await fixture<VeroBarChart>(html`<vero-bar-chart></vero-bar-chart>`);
    el.data = [
      { label: 'Jan', value: 10 },
      { label: 'Feb', value: 20 },
      { label: 'Mar', value: 15 },
    ];
    await el.updateComplete;
    const bars = el.shadowRoot!.querySelectorAll('rect.bar');
    expect(bars.length).to.equal(3);
  });

  it('renders nothing but an empty wrapper when data is empty', async () => {
    const el = await fixture<VeroBarChart>(html`<vero-bar-chart></vero-bar-chart>`);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('svg')).to.equal(null);
  });
});
