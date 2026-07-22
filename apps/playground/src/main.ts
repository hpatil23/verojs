import { themeController } from '@verojs/core';
import '@verojs/kpi-box';
import '@verojs/chart-bar';
import '@verojs/settings-panel';
import type { VeroBarChart } from '@verojs/chart-bar';

// Sync the shared theme onto the document root so plain CSS var consumers
// (and these components' own styles) pick up live changes from the
// <vero-settings-panel>.
themeController.attach(document.documentElement);

const kpis = [
  { label: 'Monthly revenue', value: 128400, unit: '$', delta: 0.042 },
  { label: 'Active users', value: 8300, delta: 0.081 },
  // Values under 1 hit d3-format's SI "milli" prefix (e.g. 0.032 -> "32m"),
  // which reads as a bug for percentage-like KPIs -- disable compact
  // formatting and pre-scale to a plain percentage instead.
  { label: 'Churn rate (%)', value: 3.2, delta: -0.006, invert: true, compact: false },
];

const kpiRow = document.getElementById('kpi-row')!;
for (const kpi of kpis) {
  const el = document.createElement('vero-kpi-box');
  el.value = kpi.value;
  el.label = kpi.label;
  if (kpi.unit) el.unit = kpi.unit;
  el.delta = kpi.delta;
  if (kpi.invert) el.invertTrend = true;
  if (kpi.compact === false) el.compact = false;
  kpiRow.appendChild(el);
}

const barChart = document.getElementById('bar-chart') as VeroBarChart;
barChart.data = [
  { label: 'Jan', value: 420 },
  { label: 'Feb', value: 512 },
  { label: 'Mar', value: 480 },
  { label: 'Apr', value: 610 },
  { label: 'May', value: 705 },
  { label: 'Jun', value: 690 },
];
