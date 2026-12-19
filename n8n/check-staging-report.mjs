import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const CASES = ['LB-N8N-ODOO-CREATE', 'LB-N8N-ODOO-REPLAY', 'LB-N8N-MISSING-EMAIL'];
const present = value => typeof value === 'string' && value.trim().length > 0;

export function checkReport(report) {
  if (!report || !Array.isArray(report.cases) ||
      report.cases.length !== CASES.length ||
      CASES.some(id => report.cases.filter(row => row?.id === id).length !== 1)) {
    throw new Error('The report must contain each staging case exactly once.');
  }

  const rows = CASES.map(id => report.cases.find(row => row.id === id));
  const states = rows.map(row => row.status);
  if (states.some(state => !['not_run', 'pass', 'fail'].includes(state))) {
    throw new Error('Case status must be not_run, pass or fail.');
  }
  const expectedStatus = states.includes('fail') ? 'fail'
    : states.every(state => state === 'pass') ? 'pass'
      : states.every(state => state === 'not_run') ? 'not_run' : 'partial';
  if (report.status !== expectedStatus) {
    throw new Error('Overall status disagrees with the case results.');
  }

  if (states.includes('pass')) {
    const targets = report.targets ?? {};
    if (!['landbotQaLabel', 'n8nTestWorkflowLabel', 'odooTestDatabaseLabel'].every(key => present(targets[key])) ||
        targets.outboundDisabled !== true || !present(report.runAt) ||
        !/T.*(?:Z|[+-]\d{2}:\d{2})$/u.test(report.runAt) || !Number.isFinite(Date.parse(report.runAt))) {
      throw new Error('Passing cases require identified test targets, outbound disabled and a timestamp with offset.');
    }
  }

  for (const row of rows.filter(row => row.status === 'pass')) {
    if (!present(row.executionReference) || !present(row.crmLookupReference)) {
      throw new Error(`${row.id} requires an execution reference and an independent CRM lookup reference.`);
    }
  }

  const [create, replay, missing] = rows;
  if (create.status === 'pass' &&
      (create.observedMatchingLeadCount !== 1 || !present(create.crmRecordAlias))) {
    throw new Error('Create must show one matching CRM lead and a record alias.');
  }
  if (replay.status === 'pass' &&
      (create.status !== 'pass' || replay.observedMatchingLeadCount !== 1 ||
       replay.sameRecordAsCreate !== true || replay.crmRecordAlias !== create.crmRecordAlias)) {
    throw new Error('Replay must show one matching lead with the same CRM record alias as create.');
  }
  if (missing.status === 'pass' &&
      (missing.observedNewLeadCount !== 0 || missing.observedStopBoundary !== 'n8n')) {
    throw new Error('The missing-email pass requires an n8n rejection and zero new CRM leads.');
  }
  return { status: expectedStatus, passedCases: states.filter(state => state === 'pass').length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node n8n/check-staging-report.mjs REPORT.json');
    console.log(JSON.stringify(checkReport(JSON.parse(readFileSync(process.argv[2], 'utf8')))));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
