import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const source = readFileSync(new URL('../nodes/RealUptime/RealUptime.node.ts', import.meta.url), 'utf8');
const block = source.slice(source.indexOf('credentials: ['), source.indexOf('requestDefaults:'));

test('the outage lookup runs without a key', () => {
	assert.match(block, /name: 'realUptimeApi'/);
	assert.match(block, /required: false/, 'a required credential stops the outage lookup in n8n');
	assert.match(block, /show: \{ resource: \['check', 'incident'\] \}/, 'monitors and incidents ask for the key');
});
