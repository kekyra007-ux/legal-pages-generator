import path from 'path';
import { generateLegalPages } from '../dist/worker.js';
import type { LegalPageKey } from '../dist/legal.js';

const selectedPages: LegalPageKey[] = [
  'privacyPolicy',
  'termsAndConditions',
  'cookiePolicy',
];

const outputDir = path.join(process.cwd(), 'output', 'legal');

console.log(`📁 Директория вывода: ${outputDir}`);
console.log(`📋 Документы для создания: ${selectedPages.join(', ')}\n`);

const result = await generateLegalPages(selectedPages, { outputDir });

if (result.created.length > 0) console.log(`✓ Создано: ${result.created.join(', ')}`);
if (result.overwritten.length > 0) console.log(`⟳ Перезаписано: ${result.overwritten.join(', ')}`);
if (result.skipped.length > 0) console.log(`⊘ Пропущено: ${result.skipped.join(', ')}`);
if (result.errors.length > 0) result.errors.forEach((entry) => console.error(`❌ ${entry.fileName}: ${entry.error}`));

console.log(`\nИтого: ${result.summary.succeeded} создано, ${result.summary.processed}/${result.summary.total} обработано`);
