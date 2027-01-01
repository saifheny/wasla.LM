import { build } from 'esbuild';

const result = await build({
  entryPoints: ['src/lib/smart/__tests__/verifySmartEngines.mjs'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false
});
const code = Buffer.from(result.outputFiles[0].contents).toString('base64');
await import('data:text/javascript;base64,' + code);
