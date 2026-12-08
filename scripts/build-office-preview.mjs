import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';

const {outputFiles} = await build({
  entryPoints:['worker/office-viewer.mjs'],
  bundle:true, write:false, minify:true, legalComments:'inline',
  format:'iife', platform:'browser', target:['es2022']
});
await writeFile('worker/office-bundle.generated.mjs', 'export default '+JSON.stringify(outputFiles[0].text)+';\n');
