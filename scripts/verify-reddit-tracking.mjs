import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync('src/lib/redditTracking.js', 'utf8').replace(/export /g, '');
function fixture({ consent = true, search = '', pathname = '/get-estimate', blockedStorage = false } = {}) {
  const scripts = [], values = new Map();
  const window = { ldnConsentGranted: consent, location: { pathname, search }, sessionStorage: {
    getItem(k) { if (blockedStorage) throw Error('blocked'); return values.get(k); },
    setItem(k,v) { if (blockedStorage) throw Error('blocked'); values.set(k,v); },
  }};
  const ctx = vm.createContext({window, URLSearchParams, document: {createElement: () => ({}),head:{appendChild(s){scripts.push(s);}}}});
  vm.runInContext(source + `
    this.page=trackRedditPageVisit;
    this.lead=trackRedditConfirmedLead;
    this.view=trackRedditViewContent;
    this.custom=trackRedditCustomEvent;
    this.formStart=trackRedditEstimateFormStart;
    this.calculator=trackRedditCalculatorComplete;
    this.phone=trackRedditPhoneClick;
    this.isView=isRedditViewContentPath;
  `, ctx);
  const events = () => window.rdt?.callQueue || [];
  return {window, scripts, ctx, events};
}
let f = fixture({consent:false});
assert.equal(await f.ctx.page(), false);assert.equal(await f.ctx.lead({eventId:'x'}), false);assert.equal(f.scripts.length,0);
assert.equal(await f.ctx.view(), false);assert.equal(await f.ctx.formStart({formLocation:'contact_form'}), false);assert.equal(await f.ctx.phone(), false);
for (const search of ['?proof=secret&eid=x','?eid=x','?proof=secret']) {
  f=fixture({search}); assert.equal(await f.ctx.page(),false);assert.equal(await f.ctx.lead({eventId:'x'}),false);assert.equal(await f.ctx.view(),false);assert.equal(f.scripts.length,0);
}
f=fixture();f.window.location.pathname='/admin/operations';assert.equal(await f.ctx.page(),false);assert.equal(await f.ctx.view(),false);assert.equal(f.scripts.length,0);
f=fixture();let a=f.ctx.page(), b=f.ctx.page();assert.equal(f.scripts.length,1);f.scripts[0].onload();await Promise.all([a,b]);assert.equal(f.events().length,2);assert.equal(f.events()[1][1],'PageVisit');
await f.ctx.lead({eventId:'verified-1'});await f.ctx.lead({eventId:'verified-1'});assert.equal(f.events().filter(e=>e[1]==='Lead').length,1);assert.deepEqual(Object.keys(f.events().at(-1)[2]),['conversionId']);
assert.equal(f.events().find(e=>e[1]==='Lead')[2].conversionId,'verified-1');
f.window.location.pathname='/another-project';await f.ctx.page();assert.equal(f.events().filter(e=>e[1]==='PageVisit').length,2);
f.window.ldnConsentGranted=false;await f.ctx.lead({eventId:'verified-2'});assert.equal(f.events().filter(e=>e[1]==='Lead').length,1);
f=fixture({blockedStorage:true});a=f.ctx.lead({eventId:'verified-3'});f.scripts[0].onload();await a;await f.ctx.lead({eventId:'verified-3'});assert.equal(f.events().filter(e=>e[1]==='Lead').length,1);
f=fixture();a=f.ctx.page();f.window.ldnConsentGranted=false;f.scripts[0].onload();await a;assert.equal(f.events().length,0);f.window.ldnConsentGranted=true;await f.ctx.page();assert.equal(f.events().length,2);
f=fixture();a=f.ctx.lead({eventId:'verified-4'});f.scripts[0].onerror();assert.equal(await a,false);assert.equal(f.events().length,0);

f=fixture({pathname:'/composite-decks'});
assert.equal(f.ctx.isView('/composite-decks'), true);
assert.equal(f.ctx.isView('/deck-builder-ashburn-va'), true);
assert.equal(f.ctx.isView('/deck-cost-calculator'), true);
assert.equal(f.ctx.isView('/'), false);
assert.equal(f.ctx.isView('/privacy-policy'), false);
a=f.ctx.view();f.scripts[0].onload();assert.equal(await a, true);
assert.equal(f.events().filter(e=>e[1]==='ViewContent').length,1);
assert.equal(await f.ctx.view(), false);
f.window.location.pathname='/';
assert.equal(await f.ctx.view(), false);
f.window.location.pathname='/composite-decks';
assert.equal(await f.ctx.view(), true);
assert.equal(f.events().filter(e=>e[1]==='ViewContent').length,2);

f=fixture({pathname:'/contact'});
a=f.ctx.formStart({formLocation:'contact_form'});f.scripts[0].onload();assert.equal(await a, true);
assert.equal(await f.ctx.formStart({formLocation:'contact_form'}), false);
assert.equal(f.events().filter(e=>e[1]==='Custom' && e[2].customEventName==='EstimateFormStart').length,1);
assert.equal(await f.ctx.calculator(), true);
assert.equal(await f.ctx.calculator(), false);
assert.equal(await f.ctx.phone(), true);
assert.equal(f.events().some(e=>e[1]==='Custom' && e[2].customEventName==='CalculatorComplete'), true);
assert.equal(f.events().some(e=>e[1]==='Custom' && e[2].customEventName==='PhoneClick'), true);
assert.equal(JSON.stringify(f.events()).includes('@'), false);

f=fixture({consent:false, pathname:'/composite-decks'});
assert.equal(await f.ctx.view(), false);
assert.equal(await f.ctx.custom('EstimateFormStart'), false);

// Confirm the current receipt-based route; proof is no longer placed in the URL.
const confirmation=fs.readFileSync('src/components/ThankYouTracking.jsx','utf8');
const client=fs.readFileSync('src/lib/leadConfirmationClient.js','utf8').replace(/export /g,'');
const ctx=vm.createContext({});
vm.runInContext(client+'\nthis.verify=verifyLeadConfirmation;',ctx);
for (const [httpOk,bodyOk,expected] of [[true,true,true],[false,true,false],[true,false,false]]) {
  const calls=[];
  const verified=await ctx.verify('verified-local','local-proof',async(url,options)=>{
    calls.push({url,options});return {ok:httpOk,json:async()=>({ok:bodyOk})};
  });
  assert.equal(verified,expected);
  assert.equal(calls[0].url,'/api/lead-confirmation/verify');
  assert.equal(calls[0].options.method,'POST');
  assert.deepEqual(JSON.parse(calls[0].options.body),{eventId:'verified-local',token:'local-proof'});
}
assert.match(confirmation,/consumeLeadConfirmationReceipt\(\)/);
assert.match(confirmation,/if \(isVerified\) \{\s*trackLeadConfirmed\(\{ eventId: receipt.eventId \}\)/);
assert(!confirmation.includes('window.location.search'),'confirmation must not take proof from URL');
assert.match(fs.readFileSync('src/components/RedditPixelTracker.jsx','utf8'), /trackRedditViewContent/);
assert.match(fs.readFileSync('src/components/RedditPixelTracker.jsx','utf8'), /EstimateFormStart|trackRedditEstimateFormStart/);
assert.match(fs.readFileSync('src/components/RedditPixelTracker.jsx','utf8'), /trackRedditPhoneClick/);
console.log('PASS: consent, sensitive routes, URL proof guard, load race, route events, ViewContent, custom mid-funnel events, deduplication, blocked storage, revocation, SDK failure, current server-verified receipt contract. No network or real leads generated.');
