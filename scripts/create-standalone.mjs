import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const dir='dist';
let html=await readFile(join(dir,'index.html'),'utf8');
const script=html.match(/<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>/);
const stylesheet=html.match(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if(!script||!stylesheet)throw new Error('Expected one generated JS bundle and stylesheet.');
const js=await readFile(join(dir,script[1].replace(/^\//,'')),'utf8');
const css=await readFile(join(dir,stylesheet[1].replace(/^\//,'')),'utf8');
// Inline the small stylesheet in the deployed entry too: embedded previews
// must not depend on a separate request to the hashed CSS asset.
html=html.replace(stylesheet[0],()=>'<style id="cloud-workshop-styles">'+css+'</style>');
await writeFile(join(dir,'index.html'),html);
html=html.replace(script[0],()=>'<script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script>');
await writeFile(join(dir,'cloud-workshop-chapter-1.html'),html);
console.log('Created standalone, dependency-free HTML preview.');
