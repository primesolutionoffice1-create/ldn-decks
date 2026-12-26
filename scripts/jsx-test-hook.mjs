import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { transformJsx } from './lib/transform-jsx.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function withExtension(filePath) {
  const extensions = ['', '.js', '.jsx', '.mjs'];
  for (const extension of extensions) {
    const candidate = filePath + extension;
    try {
      readFileSync(candidate);
      return candidate;
    } catch {
      // try the next extension
    }
  }
  return null;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('@/')) {
    const mapped = path.join(repoRoot, 'src', specifier.slice(2));
    const filePath = withExtension(mapped);
    if (filePath) return { url: pathToFileURL(filePath).href, shortCircuit: true };
  }
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && !path.extname(specifier)) {
    const parent = context.parentURL ? fileURLToPath(context.parentURL) : repoRoot;
    const filePath = withExtension(path.resolve(path.dirname(parent), specifier));
    if (filePath) return { url: pathToFileURL(filePath).href, shortCircuit: true };
  }
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url.startsWith('file:') && url.endsWith('.css')) {
    return {
      format: 'module',
      shortCircuit: true,
      source: 'export default new Proxy({}, { get: (_target, key) => String(key) });',
    };
  }
  if (url.startsWith('file:') && url.endsWith('.jsx')) {
    const source = readFileSync(fileURLToPath(url), 'utf8');
    return {
      format: 'module',
      shortCircuit: true,
      source: transformJsx(source, url),
    };
  }
  return nextLoad(url, context);
}
