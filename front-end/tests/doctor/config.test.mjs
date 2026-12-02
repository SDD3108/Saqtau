import test from 'node:test';
import assert from 'node:assert/strict';
import {withSaqtauDoctor} from '../../saqtau-doctor.config.mjs';
test('preserves main site rewrites and constrains doctor root to hostname',async()=>{
 const original={source:'/api/:path*',destination:'https://api.example.com/:path*'};
 const config=withSaqtauDoctor({images:{unoptimized:true},rewrites:async()=>[original]});
 const routes=await config.rewrites();assert.deepEqual(routes.afterFiles,[original]);assert.equal(routes.beforeFiles[0].has[0].value,'doctor.saqtauai.com');assert.equal(routes.beforeFiles[0].destination,'/doctor');assert.equal(config.images.unoptimized,true);
});
test('preserves object rewrites, existing security headers and config functions',async()=>{
 const config=await withSaqtauDoctor(async()=>({rewrites:async()=>({beforeFiles:[{source:'/old',destination:'/new'}],fallback:[]}),headers:async()=>[{source:'/family/:path*',headers:[]}]}))();
 assert.equal((await config.rewrites()).beforeFiles.at(-1).source,'/old');assert.equal((await config.headers())[0].source,'/family/:path*');
});
