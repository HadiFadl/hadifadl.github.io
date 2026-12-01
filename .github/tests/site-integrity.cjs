// Validate the generated site without contacting third-party services.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve('_site');
const origin = 'https://hadifadl.github.io';
function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => {
    const p = path.join(dir,e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
function decode(s) {
  return s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16)));
}
function checkSite() {
  const files = walk(root);
  const html = files.filter(f=>f.endsWith('.html'));
  assert.ok(html.length>200,'Expected complete site build');
  const pages = new Map();
  const errors = new Set();
  const checked = new Set();
  let references=0, external=0;
  for(const f of html) {
    const body=fs.readFileSync(f,'utf8');
    const ids=new Set([...body.matchAll(/\b(?:id|name)\s*=\s*["']([^"']+)["']/gi)].map(m=>decode(m[1])));
    pages.set(f,{body,ids});
  }
  for(const [f,{body}] of pages) {
    const rel=path.relative(root,f).split(path.sep).join('/');
    const pageUrl=origin+'/'+rel.replace(/index\.html$/,'');
    for(const tag of body.matchAll(/<(?:a|img|link|script|source|iframe|video|audio)\b[^>]*>/gi)) {
      for(const attr of tag[0].matchAll(/\b(?:href|src|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
        const raw=decode(attr[1]??attr[2]).trim();
        if(!raw || /^(?:mailto:|tel:|javascript:|data:|blob:)/i.test(raw)) continue;
        let u;
        try {u=new URL(raw,pageUrl);} catch {errors.add(rel+' -> invalid URL '+raw);continue;}
        // CAP Lab is a separate GitHub Pages project at the same domain.
        if(u.origin!==origin || /^\/cap-lab(?:\/|$)/.test(u.pathname)){external++;continue;}
        references++;
        let pathname;
        try {pathname=decodeURIComponent(u.pathname);} catch {errors.add(rel+' -> invalid path '+raw);continue;}
        let target=path.resolve(root,'.'+pathname);
        if(!target.startsWith(root+path.sep)&&target!==root){errors.add(rel+' -> invalid local path '+raw);continue;}
        if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
        checked.add(target);
        if(!fs.existsSync(target)||!fs.statSync(target).isFile()){errors.add(rel+' -> missing '+raw);continue;}
        if(u.hash && pages.has(target)){
          let fragment;
          try {fragment=decodeURIComponent(u.hash.slice(1));} catch {fragment=u.hash.slice(1);}
          if(fragment && !pages.get(target).ids.has(fragment))errors.add(rel+' -> missing fragment '+raw);
        }
      }
    }
  }
  console.log('Static integrity:',{htmlPages:html.length,localReferences:references,uniqueLocalTargets:checked.size,externalReferencesSkipped:external,errors:errors.size});
  if(errors.size) console.error([...errors].join('\n'));
  assert.equal(errors.size,0,'Broken internal links or assets');
}
module.exports={checkSite};
if(require.main===module)checkSite();
