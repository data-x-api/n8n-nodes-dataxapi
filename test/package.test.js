// Checks on the package metadata and the workflow templates.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

test('package.json follows the community node rules', () => {
	assert.equal(pkg.name, 'n8n-nodes-dataxapi');
	assert.ok(pkg.keywords.includes('n8n-community-node-package'));
	assert.equal(pkg.license, 'MIT');
	assert.deepEqual(pkg.author, { name: 'DataXAPI', email: 'support@dataxapi.com' });
	assert.equal(pkg.repository.url, 'https://github.com/data-x-api/n8n-nodes-dataxapi.git');
	assert.equal(pkg.dependencies, undefined, 'no runtime dependencies');
	for (const file of [...pkg.n8n.nodes, ...pkg.n8n.credentials]) {
		assert.ok(fs.existsSync(path.join(root, file)), `${file} is built`);
	}
});

const templatesDir = path.join(root, 'templates');
const templates = fs.readdirSync(templatesDir).filter((f) => f.endsWith('.json'));

test('there are 3 to 5 templates', () => {
	assert.ok(templates.length >= 3 && templates.length <= 5, String(templates.length));
});

for (const file of templates) {
	test(`template ${file} uses only this node and built-in nodes`, () => {
		const wf = JSON.parse(fs.readFileSync(path.join(templatesDir, file), 'utf8'));
		assert.ok(wf.name && Array.isArray(wf.nodes) && wf.connections);
		const names = new Set(wf.nodes.map((n) => n.name));
		let dataxapi = 0;
		for (const node of wf.nodes) {
			assert.ok(
				node.type === 'n8n-nodes-dataxapi.dataXApi' || node.type.startsWith('n8n-nodes-base.'),
				`${file}: ${node.type}`,
			);
			if (node.type === 'n8n-nodes-dataxapi.dataXApi') {
				dataxapi++;
				assert.ok(node.credentials && node.credentials.dataXApiApi, `${file}: credential`);
				assert.ok(node.parameters.resource && node.parameters.operation, `${file}: resource and operation`);
			}
		}
		assert.ok(dataxapi >= 1, `${file} uses the DataXAPI node`);
		for (const [from, outs] of Object.entries(wf.connections)) {
			assert.ok(names.has(from), `${file}: connection from ${from}`);
			for (const branch of outs.main) for (const c of branch) assert.ok(names.has(c.node), `${file}: to ${c.node}`);
		}
		const text = JSON.stringify(wf);
		assert.ok(!/dx_[A-Za-z0-9]{8,}/.test(text), `${file} carries no key`);
	});
}

test('the node and the English README carry no Chinese text', () => {
	for (const file of ['README.md', 'nodes/DataXApi/operations.ts', 'nodes/DataXApi/DataXApi.node.ts']) {
		assert.ok(!/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]/.test(fs.readFileSync(path.join(root, file), 'utf8')), file);
	}
});

const publicFiles = ['README.md', 'README.zh-CN.md', 'templates/README.md', 'nodes/DataXApi/operations.ts', ...templates.map((t) => `templates/${t}`)];

test('public text keeps to the wording rules', () => {
	const forbidden = /上游|供应商|转售|退款|refund/i;
	for (const file of publicFiles) {
		assert.ok(!forbidden.test(fs.readFileSync(path.join(root, file), 'utf8')), file);
	}
});

// The names public text must not carry are kept outside the repository: one regular expression per line in the file
// DATAXAPI_PUBLIC_WORDS points to, or ~/.config/dataxapi/public-words.txt. Without either this check is skipped.
const namesFile = process.env.DATAXAPI_PUBLIC_WORDS || path.join(require('node:os').homedir(), '.config', 'dataxapi', 'public-words.txt');
const names = fs.existsSync(namesFile) ? fs.readFileSync(namesFile, 'utf8').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#')) : [];

test('public text names no one on the private list', { skip: names.length === 0 && `name check skipped: no list at ${namesFile} (set DATAXAPI_PUBLIC_WORDS)` }, () => {
	const pattern = new RegExp(names.map((name) => `(?:${name})`).join('|'), 'i');
	for (const file of publicFiles) {
		assert.ok(!pattern.test(fs.readFileSync(path.join(root, file), 'utf8')), file);
	}
});
