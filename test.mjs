import assert from 'node:assert/strict'
import {summarize,run} from './core.mjs'
import {rpc} from './rpc.mjs'
import worker from './worker.mjs'
const now=Date.now()
const market={active:true,acceptingOrders:true,version:'v2',positionIds:['24','25'],conditionId:'demo',outcomes:'["A","B"]',feesEnabled:true,feeSchedule:{exponent:1,rate:.05,takerOnly:true}}
const data={asset_id:'24',market:'demo',timestamp:now,tick_size:.01,min_order_size:5,bids:[{price:.45,size:2},{price:.48,size:20}],asks:[{price:.51,size:50},{price:.5,size:100}]}
function quote(a={},d={},m={}){return summarize({...market,...m},{...data,...d},{outcome_index:0,shares:100,...a},now)}
assert.equal(quote().estimate.full_size_total,51.25)
assert.equal(quote().passive_if_fully_filled.total,48)
assert.equal(quote({shares:150}).estimate.notional,75.5)
assert.equal(quote({shares:151}).estimate.full_size_total,null)
assert.equal(quote({shares:5,side:'SELL'}).estimate.full_size_total,2.3376)
assert.equal(quote({shares:5,max_per_share:.5125}).estimate.status,'FULL_DEPTH')
assert.equal(quote({shares:5,max_per_share:.5124}).estimate.status,'LIMIT_OR_DEPTH')
assert.equal(quote({shares:4}).estimate.status,'BELOW_MINIMUM')
assert.equal(quote({},{timestamp:now-30000}).estimate.full_size_total,null)
assert.equal(quote({},{asks:[]}).estimate.status,'INSUFFICIENT_DEPTH')
assert.equal(quote({},{},{feeSchedule:null}).estimate.status,'FEE_UNKNOWN')
assert.equal(quote({},{},{feesEnabled:false}).estimate.full_size_total,50)
assert.equal(quote({},{},{version:'v1',clobTokenIds:'["24","25"]'}).estimate.full_size_total,51.25)
assert.throws(()=>quote({},{market:'other'}))
assert.throws(()=>quote({},{asset_id:'123'}))
assert.throws(()=>quote({},{},{closed:true}))
assert.throws(()=>quote({},{bids:[{price:.7,size:1}]}))
for(const [name,a]of [['place_order',{}],['search_markets',{secret:'x'}],['compare_execution',{shares:-2,market_id:'1',outcome_index:0,side:'BUY'}],['market_rules',{market_id:'http://local'}]])await assert.rejects(run(name,a))
assert.equal((await rpc({jsonrpc:'2.0',id:1,method:'tools/list'})).result.tools.length,7)
const request=(body,origin='https://example.com')=>worker.fetch(new Request('https://example.com/mcp',{method:'POST',headers:{origin,'Content-Type':'application/json'},body}))
assert.equal((await request('{}','https://untrusted.example')).status,403)
assert.equal((await request('X'.repeat(17000))).status,413)
assert.equal((await request(JSON.stringify({jsonrpc:'2.0',method:'notifications/initialized'}))).status,202)
console.log('25 checks passed')
