import {test} from 'node:test';import assert from 'node:assert/strict';import {validateAnalysis} from '../netlify/functions/analyses.mjs';
const good={topEventId:'a',nodes:[{id:'a',type:'event',name:'A',probability:0.2,children:[]}]};
test('accepts a fault tree',()=>assert.equal(validateAnalysis(good),true));test('rejects forged owners and invalid probabilities',()=>{assert.equal(validateAnalysis({...good,owner_id:'other'}),false);assert.equal(validateAnalysis({...good,nodes:[{...good.nodes[0],probability:2}]}),false)});
