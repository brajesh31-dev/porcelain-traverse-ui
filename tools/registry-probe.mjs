import assert from 'node:assert/strict';
const [name,slug]=process.argv.slice(2);
const registered=new Map();
globalThis.HTMLElement=class {};
globalThis.customElements={get:k=>registered.get(k),define:(k,v)=>registered.set(k,v)};
await import(name);
const all=['kiln-draft','glaze-load','tile-turn','slip-reserve','kiln-course','cobalt-wash','caliper-span','quench-bath'];
assert.deepEqual([...registered.keys()].sort(),(slug?[slug.slice(1)]:all).map(k=>'porcelain-traverse-'+k).sort());
