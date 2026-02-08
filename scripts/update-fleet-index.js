import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.resolve(__dirname, '../public/assets/frota');
const outputFile = path.join(assetsDir, 'index.json');

// Ensure directory exists
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Get all JSON files in the directory
const files = fs.readdirSync(assetsDir)
  .filter(file => file.endsWith('.json') && file !== 'index.json');

const indexData = {
  files: files,
  updatedAt: new Date().toISOString()
};

fs.writeFileSync(outputFile, JSON.stringify(indexData, null, 2));

console.log(`Fleet index updated with ${files.length} files:`);
files.forEach(f => console.log(` - ${f}`));
console.log(`Index saved to ${outputFile}`);
