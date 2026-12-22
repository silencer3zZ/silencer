const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs');
const app=fs.readFileSync('app.js','utf8');
const prefix=app.split('function foodImage')[0]+'\n'+app.match(/^function foodCountUnit.*$/m)[0];
const {photoSuggestions,FOOD_SEED}=new Function(prefix+'\n'+fs.readFileSync('meals.js','utf8')+'\nreturn {photoSuggestions,FOOD_SEED}')();
test('a manually corrected dish can be suggested in another slot without auto-saving',()=>{
 const v=Array(512).fill(0);v[0]=10000;
 const u=Array(512).fill(0);u[1]=10000;
 const patterns=[{id:'one',items:[{foodId:'bigpotlettucepork',grams:135},{foodId:'rice',grams:50}],pattern:[v,u]}];
 const input={rows:[['rice','porridge'],['bigpotpepper','bigpoteggplant']],scores:[[.4,.3],[.4,.3]],vectors:[u,v]};
 const {suggestions,auto}=photoSuggestions(input,patterns,FOOD_SEED,new Map());
 assert.equal(suggestions[1].choices[0].id,'bigpotlettucepork');
 assert.equal(suggestions[1].food.id,'bigpotpepper');
 assert.equal(auto,false);
});
