const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const f of ['game-1.js','pet-v30-data.js','pet-v30.js'])new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync('pet-v30-data.js','utf8')+';globalThis.data=V30_DATA;',c);const d=c.data;
for(const p of Object.values(d.records))for(const n of p.groups.flat())assert.ok(d.skills[n],n);
for(const g of Object.values(d.provisional))for(const n of g.flatMap(x=>x.split('|')))assert.ok(d.skills[n],n);
assert.ok(d.records.layer300153.groups[2].includes('火魔爆'));assert.ok(!d.records.layer300154.groups.flat().includes('火魔爆'));assert.ok(d.records.layer300155.groups[2].includes('土魔爆'));
assert.equal(d.skills['火魔爆'].scope,'all');assert.equal(d.skills['水魔爆'].mode,'physical');assert.equal(d.skills['风魔爆'].mode,'magic');assert.equal(d.skills['浴火重生'].effect,'revive');
assert.ok(fs.readFileSync('index.html','utf8').includes('pet-v30.js?v=38'));console.log('V0.30 syntax and skill record checks passed',Object.keys(d.skills).length,Object.keys(d.records).length);
