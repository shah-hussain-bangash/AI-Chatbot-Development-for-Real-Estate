import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { checkReport } from './check-staging-report.mjs';

const template = JSON.parse(readFileSync(new URL('./landbot-staging-run-template.json', import.meta.url), 'utf8'));

function passingFixture() {
  const report = structuredClone(template);
  Object.assign(report, {
    status: 'pass',
    runAt: '2026-12-17T10:00:00+04:00',
    targets: {
      landbotQaLabel: 'synthetic QA bot',
      n8nTestWorkflowLabel: 'synthetic workflow',
      odooTestDatabaseLabel: 'synthetic database',
      outboundDisabled: true,
    },
  });
  for (const [index, row] of report.cases.entries()) {
    Object.assign(row, {
      status: 'pass',
      executionReference: `fixture-execution-${index}`,
      crmLookupReference: `fixture-lookup-${index}`,
    });
  }
  Object.assign(report.cases[0], { observedMatchingLeadCount: 1, crmRecordAlias: 'fixture-lead' });
  Object.assign(report.cases[1], {
    observedMatchingLeadCount: 1, crmRecordAlias: 'fixture-lead', sameRecordAsCreate: true,
  });
  Object.assign(report.cases[2], { observedNewLeadCount: 0, observedStopBoundary: 'n8n' });
  return report;
}

test('the published template reports no staging cases run', () => {
  assert.deepEqual(checkReport(template), { status: 'not_run', passedCases: 0 });
});

test('a fully populated synthetic checker fixture passes', () => {
  assert.deepEqual(checkReport(passingFixture()), { status: 'pass', passedCases: 3 });
});

const rejectedReports = [
  ['a claimed status at odds with the case results', r => { r.status = 'not_run'; }, /status disagrees/],
  ['a duplicate case ID', r => { r.cases[2].id = r.cases[0].id; }, /exactly once/],
  ['two records after replay', r => { r.cases[1].observedMatchingLeadCount = 2; }, /Replay/],
  ['a changed record ID on replay', r => { r.cases[1].crmRecordAlias = 'another-lead'; }, /Replay/],
  ['a missing independent CRM lookup', r => { r.cases[1].crmLookupReference = null; }, /lookup/],
  ['a Landbot rejection reported as an n8n rejection', r => { r.cases[2].observedStopBoundary = 'Landbot'; }, /missing-email/],
  ['an Odoo write on the missing email path', r => { r.cases[2].observedNewLeadCount = 1; }, /missing-email/],
  ['an enabled outbound route', r => { r.targets.outboundDisabled = false; }, /outbound disabled/],
];

for (const [description, change, error] of rejectedReports) {
  test(`rejects ${description}`, () => {
    const report = passingFixture();
    change(report);
    assert.throws(() => checkReport(report), error);
  });
}
