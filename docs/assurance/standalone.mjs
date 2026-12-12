// Rebuild the single-file review copy from its source. No bundler required.
import {readFileSync,writeFileSync} from 'node:fs';
const source=name=>readFileSync(new URL('../../site/digital-me/'+name,import.meta.url),'utf8');
const target=new URL('../Digital-Me.html',import.meta.url);
let output=source('index.html').replace('<link rel="stylesheet" href="portrait.css">',()=>'<style>\n'+source('portrait.css')+'</style>');
for (const name of ['model','portrait']) {
  output=output.replace('<script src="'+name+'.js"></script>',()=>'<script>\n'+source(name+'.js')+'</script>');
}
if (process.argv.includes('--check')) {
  if(output!==readFileSync(target,'utf8')) throw Error('Rebuild docs/Digital-Me.html');
} else writeFileSync(target,output);
