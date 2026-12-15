import { copyFile, readFile, mkdir, rm, writeFile } from 'node:fs/promises';
const dirs=['kiln-draft','glaze-load','tile-turn','slip-reserve','kiln-course','cobalt-wash','caliper-span','quench-bath'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','studio.css','porcelain-traverse-ui.js','LICENSE','llm.txt','llms.txt','ACCESSIBILITY.md','README.md','CONTRIBUTING.md','SUPPORT.md','CODE_OF_CONDUCT.md','RELEASE.md','SECURITY.md','CHANGELOG.md'])await copyFile(file,'dist/'+file);
await mkdir('dist/docs/visuals',{recursive:true});
for(const file of ['README.md','API.md','MATERIALS.md','ARCHITECTURE.md','CHECKLIST.csv','visuals/hero.svg','visuals/contact-study.png'])await copyFile('docs/'+file,'dist/docs/'+file);
await writeFile('dist/.nojekyll','');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null && !/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
for(const slug of dirs){
  await mkdir('dist/'+slug);
  for(const file of ['index.html','README.md',slug+'.js'])await copyFile(slug+'/'+file,'dist/'+slug+'/'+file);
}
