import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schemaPath = path.join(root, 'data/schema/lugar.schema.json');
const placesDir = path.join(root, 'data/lugares');

async function findJsonFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await findJsonFiles(fullPath)));
    else if (entry.isFile() && entry.name.endsWith('.json')) files.push(fullPath);
  }
  return files.sort();
}

const schema = JSON.parse(await readFile(schemaPath, 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: true });
addFormats(ajv);
const validate = ajv.compile(schema);
const files = await findJsonFiles(placesDir);

if (files.length === 0) {
  console.error('Nenhuma ficha encontrada em data/lugares/.');
  process.exit(1);
}

let failed = false;
for (const file of files) {
  const relative = path.relative(root, file);
  let data;
  try {
    data = JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    failed = true;
    console.error(`✗ ${relative}: JSON inválido — ${error.message}`);
    continue;
  }

  if (validate(data)) {
    console.log(`✓ ${relative}`);
  } else {
    failed = true;
    console.error(`✗ ${relative}`);
    for (const error of validate.errors ?? []) {
      console.error(`  ${error.instancePath || '/'} ${error.message}`);
    }
  }
}

if (failed) process.exit(1);
console.log(`\n${files.length} ficha(s) válida(s).`);
