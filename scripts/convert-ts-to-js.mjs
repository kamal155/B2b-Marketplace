#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { Project } from 'ts-morph';

function rimraf(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    const p = path.join(dir, entry);
    if (fs.lstatSync(p).isDirectory()) rimraf(p);
    else fs.unlinkSync(p);
  }
  fs.rmdirSync(dir);
}

async function run() {
  const cwd = process.cwd();
  const outDir = path.join(cwd, 'tmp_emitted_js');
  if (fs.existsSync(outDir)) rimraf(outDir);

  const project = new Project({
    compilerOptions: {
      jsx: 'preserve',
      allowJs: true,
      outDir,
      target: 99, // ESNext
      module: 99, // ESNext
    },
    skipAddingFilesFromTsConfig: true,
  });

  // Add all source TS/TSX files (exclude node_modules and tmp_emitted_js)
  project.addSourceFilesAtPaths('**/*.{ts,tsx}');

  console.log('Found', project.getSourceFiles().length, 'TS/TSX files');

  const emitResult = await project.emit();
  if (emitResult.getDiagnostics().length) {
    console.warn('Emit produced diagnostics:');
    console.warn(emitResult.getDiagnostics().map(d => d.getMessageText()).join('\n'));
  }

  // Walk emitted files and map back to sources
  function walk(dir) {
    const out = [];
    if (!fs.existsSync(dir)) return out;
    for (const name of fs.readdirSync(dir)) {
      const p = path.join(dir, name);
      if (fs.lstatSync(p).isDirectory()) out.push(...walk(p));
      else out.push(p);
    }
    return out;
  }

  const emitted = walk(outDir);
  console.log('Emitted files:', emitted.length);

  for (const emittedPath of emitted) {
    const rel = path.relative(outDir, emittedPath);
    // find corresponding source that produced this file
    // try .ts and .tsx
    const sourceTs = path.join(cwd, rel.replace(/\.js$/, '.ts'));
    const sourceTsx = path.join(cwd, rel.replace(/\.js$/, '.tsx'));
    let targetSource = null;
    let newExt = '.js';
    if (fs.existsSync(sourceTsx)) {
      targetSource = sourceTsx;
      newExt = '.jsx';
    } else if (fs.existsSync(sourceTs)) {
      targetSource = sourceTs;
      newExt = '.js';
    } else {
      // Might be a config file or other TS file at root (vite.config.ts etc.)
      const altTs = path.join(cwd, rel.replace(/\.js$/, '.ts'));
      const altTsx = path.join(cwd, rel.replace(/\.js$/, '.tsx'));
      if (fs.existsSync(altTsx)) {
        targetSource = altTsx; newExt = '.jsx';
      } else if (fs.existsSync(altTs)) {
        targetSource = altTs; newExt = '.js';
      }
    }

    // If we couldn't find the original, place emitted file into the same relative path with .js
    const destPath = targetSource
      ? targetSource.replace(/\.(ts|tsx)$/, newExt)
      : path.join(cwd, rel);

    // Ensure dest directory exists
    const destDir = path.dirname(destPath);
    fs.mkdirSync(destDir, { recursive: true });

    const content = fs.readFileSync(emittedPath, 'utf8');
    fs.writeFileSync(destPath, content, 'utf8');

    if (targetSource) {
      // remove original TS/TSX file
      try { fs.unlinkSync(targetSource); } catch (e) {}
      console.log('Replaced', path.relative(cwd, targetSource), '->', path.relative(cwd, destPath));
    } else {
      console.log('Wrote emitted file', path.relative(cwd, destPath));
    }
  }

  // Cleanup
  rimraf(outDir);

  console.log('Conversion complete. Please review changes and run your project.');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
