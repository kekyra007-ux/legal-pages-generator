import assert from 'node:assert/strict';
import { access, readFile, rm } from 'fs/promises';
import path from 'path';
import test from 'node:test';
import { generateLegalPages } from '../worker.js';

async function ensureMissing(targetPath: string): Promise<void> {
  await rm(targetPath, { recursive: true, force: true });
}

test('generateLegalPages создаёт выбранные юридические документы', async () => {
  const testDir = path.join(process.cwd(), 'test-output', 'create');
  await ensureMissing(testDir);

  const result = await generateLegalPages(['privacyPolicy', 'termsAndConditions'], {
    outputDir: testDir,
  });

  assert.equal(result.created.length, 2);
  assert.equal(result.summary.succeeded, 2);
  assert.equal(result.errors.length, 0);

  await access(path.join(testDir, 'privacy-policy.html'));
  const content = await readFile(path.join(testDir, 'privacy-policy.html'), 'utf8');
  assert.match(content, /Privacy Policy/);
});

test('generateLegalPages пропускает существующие файлы при overwrite false', async () => {
  const testDir = path.join(process.cwd(), 'test-output', 'skip');
  await ensureMissing(testDir);

  await generateLegalPages(['privacyPolicy'], { outputDir: testDir });
  const result = await generateLegalPages(['privacyPolicy'], {
    outputDir: testDir,
    overwrite: false,
  });

  assert.equal(result.skipped.length, 1);
  assert.equal(result.created.length, 0);
  assert.equal(result.overwritten.length, 0);
});

test('generateLegalPages перезаписывает существующие файлы при overwrite true', async () => {
  const testDir = path.join(process.cwd(), 'test-output', 'overwrite');
  await ensureMissing(testDir);

  await generateLegalPages(['privacyPolicy'], { outputDir: testDir });
  const result = await generateLegalPages(['privacyPolicy'], {
    outputDir: testDir,
    overwrite: true,
  });

  assert.equal(result.overwritten.length, 1);
  assert.equal(result.created.length, 0);
  assert.equal(result.errors.length, 0);
});

test('generateLegalPages выбрасывает ошибку при пустом массиве страниц', async () => {
  const testDir = path.join(process.cwd(), 'test-output', 'empty');
  await ensureMissing(testDir);

  await assert.rejects(
    async () => {
      await generateLegalPages([], { outputDir: testDir });
    },
    {
      message: 'No pages selected. Provide at least one LegalPageKey.',
    },
  );
});
