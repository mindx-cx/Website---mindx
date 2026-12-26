// The sample store on the home page: its figures must add up and match the example findings
// shown above it (content/home.ts, brainScanDemo).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleOrders, sampleProducts, sampleQuestions, sampleWaiting, sum } from '../content/sampleStore.ts';
import { brainScanDemo } from '../content/home.ts';

const [revenue, fulfilment, product] = brainScanDemo.findings;

test('net sales match the example finding: down 18%, $4,200 less', () => {
  const now = sum(sampleProducts, (p) => p.now);
  const before = sum(sampleProducts, (p) => p.before);
  assert.equal(before - now, 4200);
  assert.equal(revenue.impact, '$4,200 less in net sales');
  assert.equal(revenue.problem, `Net sales are down ${Math.round(((before - now) / before) * 100)}%`);
});

test('orders waiting match the example finding: 47, 12 for more than a week', () => {
  assert.equal(fulfilment.problem, `${sum(sampleWaiting, (w) => w.orders)} orders are waiting to ship`);
  assert.ok(fulfilment.evidence.startsWith(`${sampleWaiting[2].orders} `));
});

test('Alpine Jacket matches the example finding: units down 31%, $1,800 less', () => {
  const jacket = sampleProducts.find((p) => p.name === 'Alpine Jacket')!;
  assert.equal(product.impact, `$${(jacket.before - jacket.now).toLocaleString('en-US')} less in sales`);
  assert.ok(product.evidence.includes(`${Math.round((1 - jacket.units / jacket.unitsBefore) * 100)}%`));
});

test('the words agree with the figures', () => {
  const by = (name: string) => sampleProducts.find((p) => p.name === name)!;
  const drop = (p: (typeof sampleProducts)[number]) => p.before - p.now;
  assert.equal(Math.max(...sampleProducts.map(drop)), drop(by('Alpine Jacket')));
  assert.ok(drop(by('Merino Socks')) < 0);
  assert.ok(by('Rain Shell').now > by('Merino Socks').now && by('Rain Shell').units < by('Merino Socks').units);
  assert.ok(sum(sampleProducts, (p) => p.units) >= sampleOrders);
});

test('every question has an answer, a breakdown and its working; none is about stock', () => {
  assert.equal(new Set(sampleQuestions.map((q) => q.id)).size, sampleQuestions.length);
  for (const q of sampleQuestions) {
    assert.ok(q.answer && q.detail && q.evidence.length === 3);
    assert.equal(Math.max(...q.rows.map((r) => r.share)), 1);
    assert.doesNotMatch(q.question + q.answer, /stock|inventory/i);
  }
});
