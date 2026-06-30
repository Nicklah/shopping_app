const CATS = [
  {id:'produce',  name:'Fruit & Veg',  emoji:'\u{1F966}', unit:'kg'},
  {id:'dairy',    name:'Dairy & Eggs', emoji:'\u{1F95B}', unit:'pack'},
  {id:'meat',     name:'Meat & Fish',  emoji:'\u{1F357}', unit:'pack'},
  {id:'bakery',   name:'Bakery',       emoji:'\u{1F35E}', unit:'pcs'},
  {id:'pantry',   name:'Pantry & Dry', emoji:'\u{1F96B}', unit:'pack'},
  {id:'frozen',   name:'Frozen',       emoji:'\u{1F9CA}', unit:'pack'},
  {id:'drinks',   name:'Drinks',       emoji:'\u{1F9C3}', unit:'bottle'},
  {id:'household',name:'Household',     emoji:'\u{1F9FB}', unit:'pack'},
  {id:'personal', name:'Personal Care',emoji:'\u{1F9FC}', unit:'pcs'},
  {id:'other',    name:'Other',        emoji:'\u{1F6CD}', unit:'pcs'},
];
const UNITS = ['pcs','kg','g','L','ml','pack','bottle','can','bunch'];

const CATALOG = [
  {k:['potato','potatoes','kartoffel'], cat:'produce', unit:'kg', price:1.49},
  {k:['apple','apples','apfel','äpfel'], cat:'produce', unit:'kg', price:2.49},
  {k:['banana','bananas','banane'], cat:'produce', unit:'kg', price:1.59},
  {k:['tomato','tomatoes','tomate'], cat:'produce', unit:'kg', price:2.49},
  {k:['onion','onions','zwiebel'], cat:'produce', unit:'kg', price:1.49},
  {k:['carrot','carrots','möhre','karotte'], cat:'produce', unit:'kg', price:1.29},
  {k:['lettuce','salat','iceberg'], cat:'produce', unit:'pcs', price:1.19},
  {k:['cucumber','gurke'], cat:'produce', unit:'pcs', price:0.79},
  {k:['pepper','paprika'], cat:'produce', unit:'kg', price:2.99},
  {k:['garlic','knoblauch'], cat:'produce', unit:'pcs', price:0.69},
  {k:['orange','oranges','orangen'], cat:'produce', unit:'kg', price:2.29},
  {k:['avocado'], cat:'produce', unit:'pcs', price:0.99},
  {k:['spinach','spinat'], cat:'produce', unit:'pack', price:1.29},
  {k:['mushroom','champignon','pilz'], cat:'produce', unit:'pack', price:1.49},
  {k:['milk','milch'], cat:'dairy', unit:'L', price:1.19},
  {k:['egg','eggs','ei','eier'], cat:'dairy', unit:'pack', price:2.79},
  {k:['butter'], cat:'dairy', unit:'pack', price:1.99},
  {k:['cheese','käse','gouda'], cat:'dairy', unit:'pack', price:2.49},
  {k:['yogurt','yoghurt','joghurt'], cat:'dairy', unit:'pcs', price:0.65},
  {k:['quark'], cat:'dairy', unit:'pcs', price:0.99},
  {k:['cream','sahne'], cat:'dairy', unit:'pcs', price:0.55},
  {k:['mince','minced','hackfleisch','ground meat'], cat:'meat', unit:'pack', price:4.79},
  {k:['chicken','hähnchen','hahnchen'], cat:'meat', unit:'pack', price:5.99},
  {k:['sausage','sausages','würstchen','wurst'], cat:'meat', unit:'pack', price:2.49},
  {k:['salmon','lachs'], cat:'meat', unit:'pack', price:4.99},
  {k:['ham','schinken'], cat:'meat', unit:'pack', price:1.99},
  {k:['beef','rind'], cat:'meat', unit:'kg', price:11.99},
  {k:['pork','schwein'], cat:'meat', unit:'kg', price:7.99},
  {k:['bread','brot'], cat:'bakery', unit:'pcs', price:1.99},
  {k:['roll','rolls','brötchen','brotchen','semmel'], cat:'bakery', unit:'pcs', price:0.35},
  {k:['toast'], cat:'bakery', unit:'pack', price:0.99},
  {k:['croissant'], cat:'bakery', unit:'pcs', price:0.59},
  {k:['pasta','nudel','spaghetti'], cat:'pantry', unit:'pack', price:1.09},
  {k:['rice','reis'], cat:'pantry', unit:'pack', price:1.99},
  {k:['flour','mehl'], cat:'pantry', unit:'pack', price:0.79},
  {k:['maize flour','unga','cornmeal','maize meal','corn flour'], cat:'pantry', unit:'pack', price:1.49},
  {k:['sugar','zucker'], cat:'pantry', unit:'pack', price:0.95},
  {k:['oil','öl','sunflower'], cat:'pantry', unit:'bottle', price:2.99},
  {k:['olive oil','olivenöl'], cat:'pantry', unit:'bottle', price:4.99},
  {k:['salt','salz'], cat:'pantry', unit:'pack', price:0.39},
  {k:['coffee','kaffee'], cat:'pantry', unit:'pack', price:4.99},
  {k:['tea','tee'], cat:'pantry', unit:'pack', price:1.49},
  {k:['cereal','müsli','muesli'], cat:'pantry', unit:'pack', price:1.99},
  {k:['canned tomato','dosentomaten','passata'], cat:'pantry', unit:'can', price:0.85},
  {k:['beans','bohnen'], cat:'pantry', unit:'can', price:0.79},
  {k:['honey','honig'], cat:'pantry', unit:'pcs', price:2.49},
  {k:['jam','marmelade'], cat:'pantry', unit:'pcs', price:1.49},
  {k:['nutella','chocolate spread'], cat:'pantry', unit:'pcs', price:2.99},
  {k:['pizza'], cat:'frozen', unit:'pcs', price:2.49},
  {k:['fries','pommes'], cat:'frozen', unit:'pack', price:1.99},
  {k:['ice cream','eis'], cat:'frozen', unit:'pack', price:1.99},
  {k:['frozen veg','tiefkühl','tk gemüse'], cat:'frozen', unit:'pack', price:1.49},
  {k:['peas','erbsen'], cat:'frozen', unit:'pack', price:1.49},
  {k:['spinach frozen','rahmspinat'], cat:'frozen', unit:'pack', price:1.29},
  {k:['water','wasser'], cat:'drinks', unit:'bottle', price:0.39},
  {k:['soda','cola','limonade','softdrink'], cat:'drinks', unit:'bottle', price:0.99},
  {k:['juice','saft'], cat:'drinks', unit:'bottle', price:1.49},
  {k:['beer','bier'], cat:'drinks', unit:'bottle', price:0.79},
  {k:['wine','wein'], cat:'drinks', unit:'bottle', price:3.99},
  {k:['toilet paper','toilettenpapier','klopapier'], cat:'household', unit:'pack', price:2.99},
  {k:['kitchen roll','küchenrolle','paper towel'], cat:'household', unit:'pack', price:1.49},
  {k:['dish soap','spülmittel','spulmittel'], cat:'household', unit:'pcs', price:0.95},
  {k:['detergent','waschmittel'], cat:'household', unit:'pack', price:3.99},
  {k:['trash bag','müllbeutel','garbage bag'], cat:'household', unit:'pack', price:1.49},
  {k:['foil','alufolie','aluminium'], cat:'household', unit:'pcs', price:1.29},
  {k:['sponge','schwamm'], cat:'household', unit:'pack', price:0.99},
  {k:['cling film','frischhaltefolie'], cat:'household', unit:'pcs', price:1.19},
  {k:['toothpaste','zahnpasta'], cat:'personal', unit:'pcs', price:0.95},
  {k:['shampoo'], cat:'personal', unit:'bottle', price:1.45},
  {k:['soap','seife'], cat:'personal', unit:'pcs', price:0.55},
  {k:['deodorant','deo'], cat:'personal', unit:'pcs', price:1.45},
  {k:['toothbrush','zahnbürste'], cat:'personal', unit:'pcs', price:0.99},
  {k:['shower gel','duschgel'], cat:'personal', unit:'bottle', price:0.95},
  {k:['razor','rasierer'], cat:'personal', unit:'pack', price:2.99},
  {k:['sanitary pad','sanitary towel','pad','pads','damenbinde','binden'], cat:'personal', unit:'pack', price:1.29},
  {k:['tampon','tampons'], cat:'personal', unit:'pack', price:1.49},
  {k:['hand sanitizer','sanitizer','sanitiser','desinfektion','händedesinfektion','handdesinfektion','disinfectant'], cat:'personal', unit:'bottle', price:1.99},
  {k:['cotton pad','wattepad','cotton wool','watte'], cat:'personal', unit:'pack', price:0.79},
  {k:['wet wipe','wet wipes','feuchttücher','feuchttucher','wipes'], cat:'personal', unit:'pack', price:0.95},
  {k:['toilet roll'], cat:'household', unit:'pack', price:2.99},
  {k:['tissue','tissues','taschentücher','taschentucher'], cat:'household', unit:'pack', price:0.65},
];

// ---- Currency support ----
const CUR_KEY='shopping_currency_v1';
const CUR_CUSTOM_KEY='shopping_currency_custom_v1';
const CURRENCIES = {
  EUR:{symbol:'€', pos:'before', dec:2, sep:',', space:false, label:'Euro (€)', region:'German'},
  USD:{symbol:'$', pos:'before', dec:2, sep:'.', space:false, label:'US Dollar ($)', region:'US'},
  GBP:{symbol:'£', pos:'before', dec:2, sep:'.', space:false, label:'British Pound (£)', region:'UK'},
  KES:{symbol:'KSh', pos:'before', dec:0, sep:'.', space:true, label:'Kenyan Shilling (KSh)', region:'Kenyan'},
};
try{ const cc=JSON.parse(localStorage.getItem(CUR_CUSTOM_KEY)); if(cc&&cc.symbol){ CURRENCIES.custom={symbol:cc.symbol,pos:'before',dec:(cc.dec==null?2:cc.dec),sep:'.',space:cc.symbol.length>1,label:'Custom ('+cc.symbol+')',region:'local'}; } }catch(e){}
function readCur(){ try{ let c=localStorage.getItem(CUR_KEY); if(c==null) return null; try{ c=JSON.parse(c); }catch(_){} return (typeof c==='string'&&CURRENCIES[c])?c:null; }catch(e){ return null; } }
let cur = readCur() || 'EUR';
const PRICES = {
  KES:{potato:100,apple:350,banana:120,tomato:110,onion:110,carrot:100,lettuce:50,cucumber:30,pepper:200,garlic:50,orange:200,avocado:30,spinach:50,mushroom:150,milk:70,egg:210,butter:250,cheese:350,yogurt:80,cream:120,mince:350,chicken:700,sausage:250,salmon:800,ham:300,beef:600,pork:500,bread:65,roll:20,toast:70,croissant:60,pasta:150,rice:180,flour:180,sugar:160,oil:350,'olive oil':900,salt:50,coffee:500,tea:150,cereal:400,'canned tomato':120,beans:150,honey:400,jam:250,nutella:600,pizza:500,fries:300,'ice cream':400,'frozen veg':250,peas:250,water:50,soda:70,juice:150,beer:200,wine:1200,'toilet paper':350,'kitchen roll':150,'dish soap':150,detergent:300,'trash bag':150,foil:200,sponge:50,toothpaste:200,shampoo:250,soap:60,deodorant:300,toothbrush:100,'shower gel':250,razor:150,'sanitary pad':120,tampon:300,'hand sanitizer':250,'cotton pad':150,'wet wipe':200,'toilet roll':350,tissue:80,'maize flour':165},
  GBP:{potato:1.20,apple:2.20,banana:1.10,tomato:2.20,onion:1.10,carrot:0.70,lettuce:0.65,cucumber:0.69,pepper:2.50,garlic:0.50,orange:1.90,avocado:0.80,spinach:0.85,mushroom:1.20,milk:1.20,egg:2.20,butter:1.80,cheese:2.50,yogurt:0.65,cream:1.10,mince:3.50,chicken:4.50,sausage:2.00,salmon:4.00,ham:1.80,beef:9.50,pork:6.50,bread:1.10,roll:0.30,toast:1.10,croissant:0.50,pasta:0.75,rice:1.50,flour:0.70,sugar:1.00,oil:2.00,'olive oil':4.00,salt:0.40,coffee:3.50,tea:1.50,cereal:2.00,'canned tomato':0.50,beans:0.50,honey:2.00,jam:1.20,nutella:2.50,pizza:2.00,fries:1.50,'ice cream':2.00,'frozen veg':1.20,peas:1.20,water:0.50,soda:1.00,juice:1.20,beer:1.20,wine:6.00,'toilet paper':3.50,'kitchen roll':1.50,'dish soap':1.00,detergent:3.50,'trash bag':1.50,foil:1.20,sponge:1.00,toothpaste:1.00,shampoo:1.50,soap:0.80,deodorant:1.50,toothbrush:1.00,'shower gel':1.00,razor:3.00,'sanitary pad':1.50,tampon:2.00,'hand sanitizer':1.50,'cotton pad':0.80,'wet wipe':1.00,'toilet roll':3.50,tissue:0.80,'maize flour':1.30},
  USD:{potato:2.00,apple:3.00,banana:1.30,tomato:3.50,onion:2.20,carrot:1.50,lettuce:1.80,cucumber:0.99,pepper:3.50,garlic:0.60,orange:2.50,avocado:1.00,spinach:2.50,mushroom:2.50,milk:1.05,egg:3.00,butter:4.00,cheese:4.00,yogurt:1.00,cream:2.00,mince:5.50,chicken:5.50,sausage:4.00,salmon:9.00,ham:4.00,beef:11.00,pork:7.00,bread:2.50,roll:0.50,toast:2.50,croissant:1.00,pasta:1.30,rice:2.00,flour:0.90,sugar:3.00,oil:3.50,'olive oil':9.00,salt:1.00,coffee:7.00,tea:3.00,cereal:4.00,'canned tomato':1.20,beans:1.00,honey:5.00,jam:3.00,nutella:4.00,pizza:6.00,fries:3.00,'ice cream':4.00,'frozen veg':2.00,peas:2.00,water:1.00,soda:2.00,juice:3.00,beer:2.00,wine:10.00,'toilet paper':6.00,'kitchen roll':2.50,'dish soap':3.00,detergent:8.00,'trash bag':5.00,foil:4.00,sponge:3.00,toothpaste:2.50,shampoo:5.00,soap:1.50,deodorant:4.00,toothbrush:2.00,'shower gel':4.00,razor:8.00,'sanitary pad':5.00,tampon:7.00,'hand sanitizer':3.00,'cotton pad':2.00,'wet wipe':3.00,'toilet roll':6.00,tissue:2.00,'maize flour':2.00},
};
function curSym(){ return (CURRENCIES[cur]||CURRENCIES.EUR).symbol; }
function curDec(){ return (CURRENCIES[cur]||CURRENCIES.EUR).dec; }
function catPrice(entry){ if(!entry) return undefined; if(cur==='EUR') return entry.price; const t=PRICES[cur]; return t? t[entry.k[0]] : undefined; }

const KEY = 'shopping_list_v2';
const REG_KEY = 'shopping_regulars_v1';
const BUDGET_KEY = 'shopping_budget_v1';
const HIST_KEY = 'shopping_history_v1';
const PRICE_KEY = 'shopping_prices_v1';
let items = load();
let regulars = loadReg();
let budget = loadBudget();
let history = loadHistory();
let learned = loadLearned();
let priceTouched = false;
let editingId = null;
let saveAsReg = false;
let regEditMode = false;
let budgetEdit = false;
let tmpPeriod = 'week';
let histEdit = false;

function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || []; }catch(e){ return []; } }
function save(){ persist(KEY, items); }
function loadReg(){ try{ return JSON.parse(localStorage.getItem(REG_KEY)) || []; }catch(e){ return []; } }
function saveReg(){ persist(REG_KEY, regulars); }
function loadBudget(){ try{ let b=JSON.parse(localStorage.getItem(BUDGET_KEY+'_'+cur)); if(!b && cur==='EUR') b=JSON.parse(localStorage.getItem(BUDGET_KEY)); if(b&&typeof b==='object') return {amount:(b.amount==null?null:Number(b.amount)), period:(b.period==='month'?'month':'week')}; }catch(e){} return {amount:null, period:'week'}; }
function saveBudget(){ persist(BUDGET_KEY+'_'+cur, budget); }
function loadHistory(){ try{ return JSON.parse(localStorage.getItem(HIST_KEY)) || []; }catch(e){ return []; } }
function saveHistory(){ persist(HIST_KEY, history); }
function loadLearned(){ try{ let m=JSON.parse(localStorage.getItem(PRICE_KEY+'_'+cur)); if(!m && cur==='EUR') m=JSON.parse(localStorage.getItem(PRICE_KEY)); return m||{}; }catch(e){ return {}; } }
function saveLearned(){ persist(PRICE_KEY+'_'+cur, learned); }
function catOf(id){ return CATS.find(c=>c.id===id) || CATS[CATS.length-1]; }
function eur(n){ const c=CURRENCIES[cur]||CURRENCIES.EUR; let s=(Number(n)||0).toFixed(c.dec); if(c.sep!=='.') s=s.replace('.', c.sep); return c.pos==='after' ? (s+' '+c.symbol) : (c.symbol+(c.space?' ':'')+s); }
function newId(){ return Date.now()+''+Math.random().toString(36).slice(2,6); }

function regKey(n){ return (n||'').trim().toLowerCase(); }
function findReg(n){ return regulars.find(r=>regKey(r.name)===regKey(n)); }
function addReg(t){ if(t.name && !findReg(t.name)) regulars.push({name:t.name, cat:t.cat, unit:t.unit, price:(t.price==null?null:t.price)}); saveReg(); }
function removeReg(n){ regulars=regulars.filter(r=>regKey(r.name)!==regKey(n)); saveReg(); }
function onList(n){ return items.find(i=>regKey(i.name)===regKey(n)); }

function periodStart(){
  const d=new Date(); d.setHours(0,0,0,0);
  if(budget.period==='month'){ d.setDate(1); }
  else { const day=(d.getDay()+6)%7; d.setDate(d.getDate()-day); }
  return d.getTime();
}
function tripsThisPeriod(){ const s=periodStart(); return history.filter(t=> (t.cur||'EUR')===cur && new Date(t.date).getTime()>=s); }
function spentThisPeriod(){ return tripsThisPeriod().reduce((s,t)=> s+(Number(t.amount)||0), 0); }
function basketEst(){ return items.reduce((s,i)=> s + (i.price? i.price*i.amount : 0), 0); }
function checkedEst(){ return items.filter(i=>i.done).reduce((s,i)=> s + (i.price? i.price*i.amount : 0), 0); }
function fmtDate(iso){ try{ return new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short'}); }catch(e){ return ''; } }

const nameInput=document.getElementById('nameInput');
const amtInput=document.getElementById('amtInput');
const unitSel=document.getElementById('unitSel');
const priceInput=document.getElementById('priceInput');
const perLabel=document.getElementById('perLabel');
const hint=document.getElementById('hint');
const addStar=document.getElementById('addStar');

UNITS.forEach(u=>{ const o=document.createElement('option'); o.value=u; o.textContent=u; unitSel.appendChild(o); });
unitSel.value='pcs'; updatePer();

function updatePer(){ perLabel.textContent = '/ ' + unitSel.value; }

function lookup(name){
  const t=(name||'').trim().toLowerCase();
  if(!t) return null;
  let best=null, bestLen=0;
  for(const e of CATALOG){ for(const kw of e.k){ if(t.includes(kw) && kw.length>bestLen){ best=e; bestLen=kw.length; } } }
  return best;
}

// price memory: your own prices take priority over the built-in typical ones
function recall(name){ const m=learned[regKey(name)]; return m||null; }
function rememberPrice(name, price, unit, cat){ if(price==null||isNaN(price)) return; learned[regKey(name)]={price:Number(price), unit:unit, cat:cat}; saveLearned(); }
function resolve(name){
  const mem=recall(name);
  const c=lookup(name);
  if(mem) return {price:mem.price, unit:mem.unit, cat:(mem.cat||(c?c.cat:'other')), source:'you'};
  if(c){ const p=catPrice(c); return {price:(p==null?null:p), unit:c.unit, cat:c.cat, source:'typical'}; }
  return null;
}

function onNameInput(){
  const r=resolve(nameInput.value);
  const region=(CURRENCIES[cur]||CURRENCIES.EUR).region;
  if(r && r.price!=null){
    unitSel.value=r.unit; updatePer();
    if(!priceTouched){ priceInput.value=Number(r.price).toFixed(curDec()); }
    const tag = r.source==='you' ? 'your saved price' : ('typical '+region+' price');
    hint.textContent='Files under '+catOf(r.cat).name+'  ·  '+eur(r.price)+' / '+r.unit+'  ('+tag+')'+(saveAsReg?'  •  regular':'');
  } else if(r){
    unitSel.value=r.unit; updatePer();
    hint.textContent='Files under '+catOf(r.cat).name+' — no typical '+region+' price yet. Set one and I’ll remember it.'+(saveAsReg?'  •  regular':'');
  } else {
    hint.textContent = nameInput.value.trim() ? (saveAsReg?'New item — goes to “Other”, saved as a regular.':'New item — goes to “Other”. Set a price and I’ll remember it.') : '';
  }
}

function resetEntry(){
  nameInput.value=''; amtInput.value='1'; priceInput.value=''; priceTouched=false;
  hint.textContent=''; unitSel.value='pcs'; updatePer();
  saveAsReg=false; addStar.classList.remove('on'); addStar.textContent='☆';
}

function addItem(){
  const name=nameInput.value.trim();
  if(!name) return;
  const amt=parseFloat(amtInput.value);
  const r=resolve(name);
  const cat = r? r.cat : 'other';
  const price = priceInput.value===''?null:parseFloat(priceInput.value);
  const unit = unitSel.value;
  items.push({ id:newId(), name, amount:(isNaN(amt)||amt<=0)?1:amt, unit, price, cat, done:false });
  if(price!=null) rememberPrice(name, price, unit, cat);
  if(saveAsReg){ addReg({name, cat, unit, price}); }
  save(); resetEntry(); render(); nameInput.focus();
}

// Bulk add: split by newline/comma, optional leading or trailing quantity, auto-sort
function parseBulk(text){
  return (text||'').split(/[\n,]+/).map(s=>s.trim()).filter(Boolean).map(tok=>{
    let amount=1, name=tok, m;
    m = tok.match(/^(\d+(?:[.,]\d+)?)\s*x?\s+(.+)$/i);
    if(m){ amount=parseFloat(m[1].replace(',','.')); name=m[2].trim(); }
    else {
      m = tok.match(/^(.+?)\s*x\s*(\d+(?:[.,]\d+)?)$/i);
      if(m){ name=m[1].trim(); amount=parseFloat(m[2].replace(',','.')); }
    }
    if(!(amount>0)) amount=1;
    return {amount, name};
  }).filter(t=>t.name && !/^\d+(?:[.,]\d+)?$/.test(t.name));
}
function addBulk(text){
  const parsed=parseBulk(text);
  parsed.forEach(p=>{
    const r=resolve(p.name);
    items.push({ id:newId(), name:p.name, amount:p.amount,
      unit: r? r.unit : 'pcs', price: r? r.price : null,
      cat: r? r.cat : 'other', done:false });
  });
  if(parsed.length) save();
  return parsed.length;
}

function fmtAmt(a){ return Number.isInteger(a)?a:String(a).replace('.', ','); }

function buildEditor(it){
  const w=document.createElement('div');
  w.className='editor';
  w.innerHTML=`
    <input class="ed-name" type="text" placeholder="Item name">
    <select class="ed-cat"></select>
    <div class="ed-row">
      <div class="stepper">
        <button type="button" class="ed-minus" aria-label="Less">&minus;</button>
        <input class="ed-amt" type="number" min="0" step="1" inputmode="decimal">
        <button type="button" class="ed-plus" aria-label="More">+</button>
      </div>
      <select class="ed-unit unit-sel"></select>
    </div>
    <div class="ed-row">
      <div class="price-wrap"><span class="eur">${curSym()}</span><input class="ed-price" type="number" min="0" step="0.01" placeholder="0,00" inputmode="decimal"><span class="per ed-per"></span></div>
    </div>
    <div class="ed-actions">
      <button type="button" class="ed-reg">&#9734; Regular</button>
      <span style="display:flex; gap:8px">
        <button type="button" class="ed-cancel">Cancel</button>
        <button type="button" class="ed-save">Save</button>
      </span>
    </div>`;
  const nameEl=w.querySelector('.ed-name'); nameEl.value=it.name;
  const catSel=w.querySelector('.ed-cat');
  CATS.forEach(c=>{ const o=document.createElement('option'); o.value=c.id; o.textContent=c.emoji+' '+c.name; catSel.appendChild(o); });
  catSel.value=it.cat;
  const amtEl=w.querySelector('.ed-amt'); amtEl.value=it.amount;
  const unitEl=w.querySelector('.ed-unit');
  UNITS.forEach(u=>{ const o=document.createElement('option'); o.value=u; o.textContent=u; unitEl.appendChild(o); });
  unitEl.value=it.unit;
  const priceEl=w.querySelector('.ed-price'); priceEl.value=(it.price==null?'':it.price);
  const perEl=w.querySelector('.ed-per'); const setPer=()=>perEl.textContent='/ '+unitEl.value; setPer();
  unitEl.onchange=setPer;
  const origName=it.name;
  let regOn=!!findReg(it.name);
  const regBtn=w.querySelector('.ed-reg');
  const paintReg=()=>{ regBtn.classList.toggle('on',regOn); regBtn.innerHTML=(regOn?'★':'☆')+' Regular'; };
  paintReg();
  regBtn.onclick=()=>{ regOn=!regOn; paintReg(); };
  w.querySelector('.ed-minus').onclick=()=>{ let v=parseFloat(amtEl.value)||0; amtEl.value=Math.max(0, Math.round((v-1)*100)/100); };
  w.querySelector('.ed-plus').onclick=()=>{ let v=parseFloat(amtEl.value)||0; amtEl.value=Math.round((v+1)*100)/100; };
  w.querySelector('.ed-cancel').onclick=()=>{ editingId=null; render(); };
  w.querySelector('.ed-save').onclick=()=>{
    const nm=nameEl.value.trim(); if(nm) it.name=nm;
    it.cat=catSel.value;
    const a=parseFloat(amtEl.value); it.amount=(isNaN(a)||a<=0)?1:a;
    it.unit=unitEl.value;
    it.price = priceEl.value===''?null:parseFloat(priceEl.value);
    if(it.price!=null) rememberPrice(it.name, it.price, it.unit, it.cat);
    removeReg(origName); removeReg(it.name);
    if(regOn) addReg({name:it.name, cat:it.cat, unit:it.unit, price:it.price});
    editingId=null; save(); render();
  };
  return w;
}

function renderRegulars(){
  const host=document.getElementById('regulars');
  if(regulars.length===0){ host.style.display='none'; regEditMode=false; return; }
  host.style.display='block';
  host.innerHTML='';
  const head=document.createElement('div'); head.className='reg-head';
  head.appendChild(document.createTextNode('⭐ Your regulars'));
  const editBtn=document.createElement('button'); editBtn.className='edit-reg';
  editBtn.textContent=regEditMode?'Done':'Edit';
  editBtn.onclick=()=>{ regEditMode=!regEditMode; render(); };
  head.appendChild(editBtn); host.appendChild(head);
  const pills=document.createElement('div'); pills.className='reg-pills';
  regulars.forEach(r=>{
    const on=!!onList(r.name);
    const pill=document.createElement('button'); pill.type='button';
    pill.className='reg-pill'+(on&&!regEditMode?' on':'');
    if(regEditMode){
      pill.textContent=r.name+' ';
      const x=document.createElement('span'); x.className='rm'; x.textContent='×'; pill.appendChild(x);
      pill.onclick=()=>{ removeReg(r.name); render(); };
    } else {
      pill.textContent=(on?'✓ ':'')+r.name;
      pill.onclick=()=>{
        const ex=onList(r.name);
        if(ex){ items=items.filter(i=>i!==ex); }
        else { items.push({id:newId(), name:r.name, amount:1, unit:r.unit, price:(r.price==null?null:r.price), cat:r.cat, done:false}); }
        save(); render();
      };
    }
    pills.appendChild(pill);
  });
  host.appendChild(pills);
  const h=document.createElement('div'); h.className='reg-hint';
  h.textContent=regEditMode?'Tap × to remove an item from your regulars.':'Tap a regular to add it to this trip. Tap again to remove.';
  host.appendChild(h);
}

function renderBudget(){
  const host=document.getElementById('budget');
  host.innerHTML='';
  const head=document.createElement('div'); head.className='panel-head';
  head.appendChild(document.createTextNode('💰 Budget'));
  host.appendChild(head);
  const editing = budgetEdit || budget.amount==null;
  if(editing){
    if(budget.amount!=null){
      const link=document.createElement('button'); link.className='link'; link.textContent='Cancel';
      link.onclick=()=>{ budgetEdit=false; render(); }; head.appendChild(link);
    }
    tmpPeriod = budget.period || 'week';
    const form=document.createElement('div'); form.className='bform';
    const pw=document.createElement('div'); pw.className='price-wrap';
    pw.innerHTML='<span class="eur">'+curSym()+'</span><input id="bAmt" type="number" min="0" step="1" inputmode="decimal" placeholder="e.g. 80"><span class="per" id="bPer">/ '+tmpPeriod+'</span>';
    form.appendChild(pw);
    const seg=document.createElement('div'); seg.className='seg';
    [['week','Per week'],['month','Per month']].forEach(([p,lbl])=>{
      const b=document.createElement('button'); b.textContent=lbl; b.className=(tmpPeriod===p?'on':'');
      b.onclick=()=>{ tmpPeriod=p; [...seg.children].forEach((c,i)=>c.classList.toggle('on', (i===0?'week':'month')===p)); document.getElementById('bPer').textContent='/ '+p; };
      seg.appendChild(b);
    });
    form.appendChild(seg);
    const acts=document.createElement('div'); acts.className='bform-actions';
    if(budget.amount!=null){
      const clr=document.createElement('button'); clr.className='clear'; clr.textContent='Remove budget';
      clr.onclick=()=>{ budget.amount=null; saveBudget(); budgetEdit=false; render(); }; acts.appendChild(clr);
    }
    const saveB=document.createElement('button'); saveB.className='act b-save'; saveB.textContent='Save';
    saveB.onclick=()=>{
      const v=parseFloat(String(document.getElementById('bAmt').value).replace(',','.'));
      if(isNaN(v)||v<0){ alert('Enter a budget amount, e.g. 80'); return; }
      budget.amount=v; budget.period=tmpPeriod; saveBudget(); budgetEdit=false; render();
    };
    acts.appendChild(saveB);
    form.appendChild(acts);
    host.appendChild(form);
    const amtEl=document.getElementById('bAmt'); if(budget.amount!=null) amtEl.value=budget.amount;
    return;
  }
  const link=document.createElement('button'); link.className='link'; link.textContent='Edit';
  link.onclick=()=>{ budgetEdit=true; render(); }; head.appendChild(link);
  const spent=spentThisPeriod(); const left=budget.amount-spent; const est=basketEst();
  const figs=document.createElement('div'); figs.className='budget-figs';
  figs.innerHTML =
    '<div class="fig"><div class="lbl">Budget / '+budget.period+'</div><div class="val">'+eur(budget.amount)+'</div></div>'+
    '<div class="fig"><div class="lbl">Spent this '+budget.period+'</div><div class="val">'+eur(spent)+'</div></div>'+
    '<div class="fig"><div class="lbl">Left</div><div class="val '+(left<0?'over':'ok')+'">'+eur(left)+'</div></div>';
  host.appendChild(figs);
  const pct = budget.amount>0 ? Math.min(100,(spent/budget.amount)*100) : 0;
  const bar=document.createElement('div'); bar.className='bar';
  const span=document.createElement('span'); span.style.width=pct+'%'; if(left<0) span.className='over';
  bar.appendChild(span); host.appendChild(bar);
  if(est>0){
    const note=document.createElement('div'); note.className='budget-note';
    const after=left-est;
    note.textContent='This basket (est.): '+eur(est)+' — buying it all would leave '+eur(after)+(after<0?' (over budget).':' this '+budget.period+'.');
    host.appendChild(note);
  }
}

function renderHistory(){
  const host=document.getElementById('history');
  host.innerHTML='';
  const head=document.createElement('div'); head.className='panel-head';
  head.appendChild(document.createTextNode('🧾 Recent trips'));
  const curHist=history.filter(t=>(t.cur||'EUR')===cur);
  if(curHist.length>0){
    const link=document.createElement('button'); link.className='link'; link.textContent=histEdit?'Done':'Edit';
    link.onclick=()=>{ histEdit=!histEdit; render(); }; head.appendChild(link);
  }
  host.appendChild(head);
  if(curHist.length===0){
    const e=document.createElement('div'); e.className='hist-empty';
    e.textContent='No trips logged yet. Tap “Done shopping” after a shop to record what you spent.';
    host.appendChild(e); return;
  }
  const trips=tripsThisPeriod().length; const spent=spentThisPeriod();
  const sub=document.createElement('div'); sub.className='budget-note'; sub.style.marginTop='0'; sub.style.marginBottom='8px';
  sub.textContent='This '+budget.period+': '+eur(spent)+' across '+trips+' trip'+(trips===1?'':'s')+'.';
  host.appendChild(sub);
  const sorted=[...curHist].sort((a,b)=> new Date(b.date)-new Date(a.date)).slice(0,12);
  sorted.forEach(t=>{
    const row=document.createElement('div'); row.className='trip';
    const left=document.createElement('div');
    const d=document.createElement('div'); d.className='date'; d.textContent=fmtDate(t.date);
    const m=document.createElement('div'); m.className='meta'; m.textContent=(t.items||0)+' item'+((t.items||0)===1?'':'s');
    left.appendChild(d); left.appendChild(m); row.appendChild(left);
    const amt=document.createElement('div'); amt.className='amt'; amt.textContent=eur(t.amount); row.appendChild(amt);
    if(histEdit){
      const rm=document.createElement('button'); rm.className='rm'; rm.textContent='×';
      rm.onclick=()=>{ history=history.filter(x=>x!==t); saveHistory(); render(); }; row.appendChild(rm);
    }
    host.appendChild(row);
  });
}

function renderPrefs(){
  const host=document.getElementById('prefs');
  host.innerHTML='';
  const n=Object.keys(learned).length;
  if(n===0) return;
  const b=document.createElement('button');
  b.style.cssText='background:none;border:none;color:#7c8a83;font-size:12px;cursor:pointer;text-decoration:underline';
  b.textContent='Forget my '+n+' saved price'+(n===1?'':'s')+' (use typical again)';
  b.onclick=()=>{ if(confirm('Forget your saved prices and go back to the built-in typical German prices?')){ learned={}; saveLearned(); render(); } };
  host.appendChild(b);
}

function render(){
  renderBudget();
  renderRegulars();
  renderHistory();
  renderPrefs();
  const root=document.getElementById('lists');
  root.innerHTML='';
  const left=items.filter(i=>!i.done).length;
  const done=items.filter(i=>i.done).length;
  const grand=basketEst();
  document.getElementById('stat-left').textContent=left+' to buy';
  document.getElementById('stat-done').textContent=done+' in cart';
  document.getElementById('stat-total').textContent=eur(grand)+' est.';
  document.getElementById('doneBtn').disabled = done===0;
  document.getElementById('clearBtn').disabled = items.length===0;

  if(items.length===0){
    root.innerHTML='<div class="empty"><div class="big">\u{1F9FA}</div><p><strong>Your list is empty</strong></p><p>Type an item below, paste a whole list, or tap a regular.</p></div>';
    return;
  }
  CATS.forEach(c=>{
    const group=items.filter(i=>i.cat===c.id);
    if(group.length===0) return;
    group.sort((a,b)=> (a.done-b.done));
    const subtotal=group.reduce((s,i)=> s + (i.price? i.price*i.amount : 0), 0);
    const sec=document.createElement('section'); sec.className='cat';
    sec.innerHTML=`<div class="cat-head"><span class="emoji">${c.emoji}</span>${c.name}<span class="sub-total">${eur(subtotal)}</span></div>`;
    const list=document.createElement('div'); list.className='list';
    group.forEach(it=>{
      if(editingId===it.id){ list.appendChild(buildEditor(it)); return; }
      const row=document.createElement('div'); row.className='item'+(it.done?' done':'');
      const lineTotal = it.price!=null ? it.price*it.amount : null;
      const metaBits = [fmtAmt(it.amount)+' '+it.unit];
      if(it.price!=null) metaBits.push(eur(it.price)+' / '+it.unit);
      row.innerHTML=`
        <div class="check" data-act="toggle"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
        <div class="item-body" data-act="toggle">
          <div class="item-name"></div>
          <div class="item-meta"></div>
        </div>
        <div class="item-line"><div class="item-total">${lineTotal!=null?eur(lineTotal):'—'}</div></div>
        <button class="edit" aria-label="Edit item"><span>✎</span> Edit</button>
        <button class="del" aria-label="Remove item"><span class="x">×</span> Remove</button>`;
      row.querySelector('.item-name').textContent=it.name;
      row.querySelector('.item-meta').textContent=metaBits.join('  ·  ');
      row.querySelectorAll('[data-act=toggle]').forEach(el=> el.onclick=()=>{ it.done=!it.done; save(); render(); });
      row.querySelector('.edit').onclick=(e)=>{ e.stopPropagation(); editingId=it.id; render(); };
      row.querySelector('.del').onclick=(e)=>{ e.stopPropagation(); items=items.filter(x=>x.id!==it.id); save(); render(); };
      list.appendChild(row);
    });
    sec.appendChild(list); root.appendChild(sec);
  });
}

// events
document.getElementById('addBtn').onclick=addItem;
document.getElementById('minus').onclick=()=>{ let v=parseFloat(amtInput.value)||0; v=Math.max(0, Math.round((v-1)*100)/100); amtInput.value=v; };
document.getElementById('plus').onclick=()=>{ let v=parseFloat(amtInput.value)||0; amtInput.value=Math.round((v+1)*100)/100; };
nameInput.addEventListener('input', onNameInput);
nameInput.addEventListener('keydown',e=>{ if(e.key==='Enter') addItem(); });
priceInput.addEventListener('input',()=>{ priceTouched=true; });
priceInput.addEventListener('keydown',e=>{ if(e.key==='Enter') addItem(); });
unitSel.addEventListener('change', updatePer);
addStar.onclick=()=>{
  saveAsReg=!saveAsReg;
  addStar.classList.toggle('on',saveAsReg);
  addStar.textContent=saveAsReg?'★':'☆';
  onNameInput();
};

// bulk add
const singleAdd=document.getElementById('singleAdd');
const bulkAdd=document.getElementById('bulkAdd');
const bulkText=document.getElementById('bulkText');
document.getElementById('bulkOpen').onclick=()=>{ singleAdd.style.display='none'; bulkAdd.style.display='block'; bulkText.focus(); };
document.getElementById('bulkCancel').onclick=()=>{ bulkText.value=''; bulkAdd.style.display='none'; singleAdd.style.display='block'; };
document.getElementById('bulkAll').onclick=()=>{
  const n=addBulk(bulkText.value);
  bulkText.value=''; bulkAdd.style.display='none'; singleAdd.style.display='block';
  if(n>0){ render(); hint.textContent='Added '+n+' item'+(n===1?'':'s')+' and sorted them into aisles.'; setTimeout(()=>{ if(hint.textContent.startsWith('Added ')) hint.textContent=''; },3500); }
};

document.getElementById('clearBtn').onclick=()=>{
  if(items.length===0) return;
  if(confirm('Clear the whole list? This removes all '+items.length+' item'+(items.length===1?'':'s')+'. Your regulars, budget and history stay.')){
    items=[]; editingId=null; regEditMode=false; save(); render();
  }
};
document.getElementById('doneBtn').onclick=()=>{
  const checked=items.filter(i=>i.done);
  if(checked.length===0) return;
  const est=checkedEst();
  const input=prompt('Finished shopping? Enter what you actually spent (edit the estimate if needed):', est.toFixed(curDec()));
  if(input===null) return;
  const amount=parseFloat(String(input).replace(',','.').replace(/[^0-9.]/g,''));
  if(isNaN(amount)||amount<0){ alert('Please enter a valid amount, e.g. 52.30'); return; }
  history.push({date:new Date().toISOString(), amount:amount, items:checked.length, cur:cur});
  saveHistory();
  items=items.filter(i=>!i.done); regEditMode=false; save(); render();
};


// share
function buildShareText(){
  const tobuy=items.filter(i=>!i.done);
  if(tobuy.length===0) return '';
  let body='', total=0, hasPrice=false;
  CATS.forEach(c=>{
    const g=tobuy.filter(i=>i.cat===c.id);
    if(!g.length) return;
    const NM=c.name.toUpperCase();
    body+='\n'+c.emoji+' '+NM+'\n'+'─'.repeat(NM.length)+'\n';
    g.forEach(it=>{
      let q='';
      if(!(it.amount===1 && it.unit==='pcs')) q=' — '+fmtAmt(it.amount)+' '+it.unit;
      body+='• '+it.name+q+'\n';
      if(it.price!=null){ total+=it.price*it.amount; hasPrice=true; }
    });
  });
  let out='🛒 SHOPPING LIST · '+tobuy.length+' item'+(tobuy.length===1?'':'s')+(hasPrice?' (~'+eur(total)+')':'')+'\n'+body;
  if(hasPrice) out+='\nTotal (est.): '+eur(total);
  return out.trim();
}
function shareList(){
  const text=buildShareText();
  if(!text){ alert('Your list is empty — add a few things first.'); return; }
  openShareModal(text);
}
function openShareModal(text){
  document.getElementById('shareText').value=text;
  document.getElementById('shareWa').dataset.url='https://wa.me/?text='+encodeURIComponent(text);
  document.getElementById('shareMail').href='https://mail.google.com/mail/?view=cm&fs=1&su='+encodeURIComponent('Shopping list')+'&body='+encodeURIComponent(text);
  document.getElementById('shareMore').style.display = navigator.share ? 'block' : 'none';
  document.getElementById('shareModal').style.display='flex';
}
function closeShareModal(){ document.getElementById('shareModal').style.display='none'; }
function copyText(t){
  if(navigator.clipboard && navigator.clipboard.writeText){ return navigator.clipboard.writeText(t); }
  const ta=document.getElementById('shareText'); ta.focus(); ta.select();
  try{ document.execCommand('copy'); }catch(e){}
  return Promise.resolve();
}
document.getElementById('shareBtn').onclick=shareList;
document.getElementById('shareModalX').onclick=closeShareModal;
document.getElementById('shareModal').onclick=(e)=>{ if(e.target.id==='shareModal') closeShareModal(); };
document.getElementById('shareWa').onclick=()=>{ const u=document.getElementById('shareWa').dataset.url; if(!u) return; const w=window.open(u,'whatsappWeb'); if(w) w.focus(); };
document.getElementById('shareMore').onclick=()=>{ if(navigator.share){ navigator.share({title:'Shopping list', text:document.getElementById('shareText').value}).catch(()=>{}); } };
document.getElementById('shareCopy').onclick=()=>{ const t=document.getElementById('shareText').value; copyText(t).then(()=>{ const b=document.getElementById('shareCopy'); const o=b.textContent; b.textContent='Copied ✓'; setTimeout(()=>{ b.textContent=o; },1500); }); };

// currency picker
const curSel=document.getElementById('curSel');
function buildCurOptions(){
  curSel.innerHTML='';
  Object.keys(CURRENCIES).forEach(code=>{ const o=document.createElement('option'); o.value=code; o.textContent=CURRENCIES[code].label; curSel.appendChild(o); });
  const oc=document.createElement('option'); oc.value='__custom__'; oc.textContent='Custom…'; curSel.appendChild(oc);
  curSel.value=(CURRENCIES[cur]?cur:'EUR');
}
function updateCurUI(){ const s=document.getElementById('addCurSym'); if(s) s.textContent=curSym(); if(curSel) curSel.value=(CURRENCIES[cur]?cur:'EUR'); }
function setCurrency(code){ cur=code; persist(CUR_KEY, cur); budget=loadBudget(); learned=loadLearned(); updateCurUI(); render(); }
curSel.onchange=()=>{
  const v=curSel.value;
  if(v==='__custom__'){
    const sym=prompt('Enter a currency symbol or code (e.g. ₹, R$, CHF):', (CURRENCIES.custom?CURRENCIES.custom.symbol:''));
    if(!sym||!sym.trim()){ updateCurUI(); return; }
    const sName=sym.trim();
    CURRENCIES.custom={symbol:sName,pos:'before',dec:2,sep:'.',space:sName.length>1,label:'Custom ('+sName+')',region:'local'};
    persist(CUR_CUSTOM_KEY, {symbol:sName,dec:2});
    buildCurOptions(); setCurrency('custom'); return;
  }
  setCurrency(v);
};
buildCurOptions();
updateCurUI();

// backup & restore (export / import)
function gatherData(){
  const data={};
  for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k && k.indexOf('shopping_')===0){ data[k]=localStorage.getItem(k); } }
  return data;
}
function exportData(){
  const payload={ app:'shopping-list', version:1, exportedAt:new Date().toISOString(), data:gatherData() };
  const blob=new Blob([JSON.stringify(payload,null,2)], {type:'application/json'});
  const url=URL.createObjectURL(blob);
  const d=new Date();
  const ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const a=document.createElement('a');
  a.href=url; a.download='shopping-list-backup-'+ds+'.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 1500);
}
function importData(file){
  const reader=new FileReader();
  reader.onload=()=>{
    let payload;
    try{ payload=JSON.parse(reader.result); }catch(e){ alert('That file isn’t valid — couldn’t read it.'); return; }
    if(!payload || payload.app!=='shopping-list' || !payload.data || typeof payload.data!=='object'){ alert('That doesn’t look like a Shopping List backup.'); return; }
    if(!confirm('Restore this backup? It will REPLACE your current lists, regulars, budgets, history and saved prices on this device.')) return;
    const toRemove=[];
    for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k && k.indexOf('shopping_')===0) toRemove.push(k); }
    toRemove.forEach(k=>localStorage.removeItem(k));
    Object.keys(payload.data).forEach(k=>{ if(k.indexOf('shopping_')===0) localStorage.setItem(k, payload.data[k]); });
    alert('Restored. The app will now reload.');
    location.reload();
  };
  reader.onerror=()=>alert('Could not read that file.');
  reader.readAsText(file);
}
document.getElementById('exportBtn').onclick=exportData;
document.getElementById('importBtn').onclick=()=>document.getElementById('importFile').click();
document.getElementById('importFile').onchange=(e)=>{ const ff=e.target.files&&e.target.files[0]; if(ff) importData(ff); e.target.value=''; };

// =====================================================================
//  Backend: passwordless login + private per-user sync (Supabase)
// =====================================================================
let sb=null, currentUser=null, realtimeChan=null;
const PENDING_KEY='__sync_pending_v1';
const OWNER_KEY='__sync_owner_v1';

function initClient(){
  if(sb) return sb;
  try{ if(window.supabase && window.SUPABASE_URL && window.SUPABASE_ANON_KEY){ sb=window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY); } }catch(e){}
  return sb;
}
function setSyncDot(state){ const d=document.getElementById('syncDot'); if(d) d.className='sync-dot'+(state?(' '+state):''); }

// every shopping_* key plus the known fixed keys
function syncKeys(){
  const ks=[KEY,REG_KEY,HIST_KEY,CUR_KEY,CUR_CUSTOM_KEY];
  for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k && k.indexOf('shopping_')===0 && ks.indexOf(k)<0) ks.push(k); }
  return ks;
}
function pendingGet(){ try{ return JSON.parse(localStorage.getItem(PENDING_KEY))||{}; }catch(e){ return {}; } }
function pendingSet(q){ try{ localStorage.setItem(PENDING_KEY, JSON.stringify(q)); }catch(e){} }
function queuePending(k){ const q=pendingGet(); q[k]=1; pendingSet(q); }
function clearPending(k){ const q=pendingGet(); delete q[k]; pendingSet(q); }

// write-through: always cache locally, then push to the cloud
function persist(k, obj){
  try{ localStorage.setItem(k, JSON.stringify(obj)); }catch(e){}
  cloudPush(k, obj);
}
async function cloudPush(k, obj){
  if(!sb || !currentUser){ return; }
  setSyncDot('syncing'); queuePending(k);
  try{
    const { error } = await sb.from('app_state').upsert({ user_id:currentUser.id, key:k, value:obj, updated_at:new Date().toISOString() });
    if(error) throw error;
    clearPending(k);
    if(Object.keys(pendingGet()).length===0) setSyncDot('');
  }catch(e){ setSyncDot('offline'); }
}
async function flushPending(){
  if(!sb || !currentUser) return;
  for(const k of Object.keys(pendingGet())){
    let v=null; try{ v=JSON.parse(localStorage.getItem(k)); }catch(e){}
    if(v==null){ clearPending(k); continue; }
    await cloudPush(k, v);
  }
}

// rebuild the in-memory state from the local cache, then repaint
function refreshFromCache(){
  cur = readCur() || 'EUR';
  items=load(); regulars=loadReg(); budget=loadBudget(); history=loadHistory(); learned=loadLearned();
  updateCurUI(); render();
}

async function pullAll(){
  if(!sb || !currentUser) return;
  setSyncDot('syncing');
  try{
    const { data, error } = await sb.from('app_state').select('key,value');
    if(error) throw error;
    if(data && data.length){
      data.forEach(row=>{ try{ localStorage.setItem(row.key, JSON.stringify(row.value)); }catch(e){} });
    } else {
      // first time on the cloud: migrate whatever is already on this device upward
      syncKeys().forEach(k=>{ const raw=localStorage.getItem(k); if(raw!=null){ try{ cloudPush(k, JSON.parse(raw)); }catch(e){} } });
    }
    setSyncDot('');
  }catch(e){ setSyncDot('offline'); }
  refreshFromCache();
}

function subscribeRealtime(){
  if(!sb || !currentUser) return;
  if(realtimeChan){ try{ sb.removeChannel(realtimeChan); }catch(e){} realtimeChan=null; }
  realtimeChan = sb.channel('app_state_'+currentUser.id)
    .on('postgres_changes', { event:'*', schema:'public', table:'app_state', filter:'user_id=eq.'+currentUser.id }, payload=>{
      const row=payload.new||payload.old; if(!row||!row.key) return;
      if(payload.eventType==='DELETE'){ localStorage.removeItem(row.key); if(editingId===null) refreshFromCache(); return; }
      const incoming=JSON.stringify(row.value);
      if(localStorage.getItem(row.key)===incoming) return; // ignore our own echo
      localStorage.setItem(row.key, incoming);
      if(editingId===null) refreshFromCache(); // don't disrupt an open editor
    })
    .subscribe();
}

function showAuth(show){
  const a=document.getElementById('authScreen'); if(a) a.style.display=show?'flex':'none';
  const b=document.getElementById('acctBar'); if(b) b.style.display=show?'none':'flex';
}
function authMsg(t, kind){ const m=document.getElementById('authMsg'); if(m){ m.textContent=t||''; m.className='auth-msg'+(kind?(' '+kind):''); } }

async function onSignedIn(user){
  currentUser=user;
  // if this browser last held a different account, drop that cache so nothing bleeds across users
  try{ const owner=localStorage.getItem(OWNER_KEY); if(owner && owner!==user.id){ syncKeys().forEach(k=>localStorage.removeItem(k)); localStorage.removeItem(PENDING_KEY); } localStorage.setItem(OWNER_KEY, user.id); }catch(e){}
  const who=document.getElementById('acctWho'); if(who) who.textContent=user.email||'Signed in';
  showAuth(false);
  await pullAll();
  await flushPending();
  subscribeRealtime();
}

async function bootAuth(){
  initClient();
  if(!sb){ showAuth(true); authMsg('Couldn’t load the backend — check your connection and reload.','err'); return; }
  try{
    const { data:{ session } } = await sb.auth.getSession();
    if(session && session.user){ await onSignedIn(session.user); } else { showAuth(true); }
  }catch(e){ showAuth(true); }
  sb.auth.onAuthStateChange((_evt, sess)=>{
    if(sess && sess.user){ if(!currentUser || currentUser.id!==sess.user.id) onSignedIn(sess.user); }
    else { currentUser=null; if(realtimeChan){ try{ sb.removeChannel(realtimeChan); }catch(e){} realtimeChan=null; } showAuth(true); }
  });
}

// ---- login form wiring ----
(function wireAuth(){
  const email=document.getElementById('authEmail');
  const code=document.getElementById('authCode');
  const sendBtn=document.getElementById('authSend');
  const verifyBtn=document.getElementById('authVerify');
  let theEmail='';
  if(!email||!sendBtn) return;
  sendBtn.onclick=async ()=>{
    const e=(email.value||'').trim();
    if(!/.+@.+\..+/.test(e)){ authMsg('Enter a valid email address.','err'); return; }
    if(!initClient()){ authMsg('Backend not ready — reload the page.','err'); return; }
    theEmail=e; sendBtn.disabled=true; authMsg('Sending sign-in email…');
    const { error } = await sb.auth.signInWithOtp({ email:e, options:{ shouldCreateUser:true, emailRedirectTo: window.location.origin + window.location.pathname } });
    sendBtn.disabled=false;
    if(error){ authMsg(error.message,'err'); return; }
    document.getElementById('authStepEmail').style.display='none';
    document.getElementById('authStepCode').style.display='block';
    document.getElementById('authSub').textContent='We emailed '+e+'. Open it and tap the sign-in link — you’ll land back here signed in. (If your email shows a 6-digit code instead, type it below.)';
    authMsg('Email sent — check your inbox (and spam).','ok'); code.focus();
  };
  verifyBtn.onclick=async ()=>{
    const t=(code.value||'').replace(/\s/g,'');
    if(t.length<6){ authMsg('Enter the 6-digit code.','err'); return; }
    if(!initClient()){ authMsg('Backend not ready — reload the page.','err'); return; }
    verifyBtn.disabled=true; authMsg('Signing in…');
    const { error } = await sb.auth.verifyOtp({ email:theEmail, token:t, type:'email' });
    verifyBtn.disabled=false;
    if(error){ authMsg(error.message,'err'); return; }
    authMsg('',''); // success handled by onAuthStateChange
  };
  document.getElementById('authBack').onclick=()=>{
    document.getElementById('authStepCode').style.display='none';
    document.getElementById('authStepEmail').style.display='block';
    document.getElementById('authSub').textContent='Sign in to keep your list private and in sync across your devices.';
    authMsg(''); code.value='';
  };
  email.addEventListener('keydown',e=>{ if(e.key==='Enter') sendBtn.click(); });
  code.addEventListener('keydown',e=>{ if(e.key==='Enter') verifyBtn.click(); });
  const out=document.getElementById('signOutBtn');
  if(out) out.onclick=async ()=>{ try{ if(sb) await sb.auth.signOut(); }catch(e){} syncKeys().forEach(k=>localStorage.removeItem(k)); localStorage.removeItem(PENDING_KEY); location.reload(); };
})();

window.addEventListener('online', ()=>{ flushPending(); });

render();
bootAuth();
