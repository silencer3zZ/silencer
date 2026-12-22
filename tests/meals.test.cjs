const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const app=fs.readFileSync('app.js','utf8');
const src=app.split('function foodImage')[0]+'\n'+app.match(/^function foodCountUnit[^\{]*\{[^}]*\}/m)[0];
const {stepEnergy,movement,sensorDelta,mealEntry,cloudCandidates,FOOD_SEED}=new Function(src+'\n'+fs.readFileSync('meals.js','utf8')+'\nreturn {stepEnergy,movement,sensorDelta,mealEntry,cloudCandidates,FOOD_SEED}')();
test('Net energy, overlap, old partial readings, weight snapshot',()=>{
  assert.equal(stepEnergy(10000,60),294);
  assert.equal(movement({count:10000},[{name:'快走',kcal:150},{name:'游泳',kcal:80}],60).total,374);
  assert.equal(movement({count:10000,kcal:294},[{type:'run',kcal:400}],90).total,400);
  assert.equal(movement({count:99999,partial:true},[],75).total,0);
  assert.equal(movement({count:10000,kcal:294},[],80).total,294);
});
test('no old steps assigned to today or double count on identical reads',()=>{
  const a=sensorDelta(null,'today',50000,1);
  assert.equal(a.total,0);
  const b=sensorDelta(a,'today',51000,1);
  assert.equal(b.total,1000);
  assert.equal(sensorDelta(b,'today',51000,1).total,1000);
  assert.equal(sensorDelta(b,'tomorrow',55000,1).total,0);
  assert.equal(sensorDelta(b,'today',100,2).total,0);
});
test('vision labels map to food IDs',()=>{
  const labels=fs.readFileSync('scripts/foods-en.txt','utf8').trim().split('\n').map(l=>l.split(' ')[0]);
  for(const label of labels) assert.ok(['none','unknown'].includes(label)||FOOD_SEED.some(f=>f.id===label),label);
  assert.equal(labels.length,new Set(labels).size);
});
test('online recognition preserves model names and requires missing values',()=>{
 const rows=cloudCandidates(JSON.stringify({items:[{id:'rice',name:'德芙牛奶巧克力 43克装',amount:43,unit:'g',calories:230},{id:'apple',name:'品牌饮料 500毫升装',amount:500,unit:'ml',calories:null}]}));
 assert.equal(rows[0].food.name,'德芙牛奶巧克力 43克装');
 assert.equal(Math.round(mealEntry(rows[0].food,rows[0].grams,'午餐').k),230);
 assert.equal(rows[1].food.name,'品牌饮料 500毫升装');assert.equal(rows[1].food.photoUnit,'毫升');assert.equal(rows[1].food.k,null);
 assert.throws(()=>cloudCandidates('oops'));
});
