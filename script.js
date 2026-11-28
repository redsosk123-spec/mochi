const products=[
{id:1,name:"موچی توت‌فرنگی",en:"Strawberry",emoji:"🍓",cat:"fruity",price:85000,old:98000,desc:"مغز کرم توت‌فرنگی + تکه میوه تازه، پرفروش‌ترین!"},
{id:2,name:"موچی انبه",en:"Mango",emoji:"🥭",cat:"fruity",price:89000,old:0,desc:"پوره انبه طبیعی با کرم وانیلی لطیف"},
{id:3,name:"موچی ماچا",en:"Matcha",emoji:"🍵",cat:"japan",price:95000,old:110000,desc:"چای سبز ماچای وارداتی کیوتو + لوبیا قرمز"},
{id:4,name:"موچی شکلات بلژیکی",en:"Chocolate",emoji:"🍫",cat:"choco",price:89000,old:0,desc:"گاناش شکلات تلخ ۷۰٪ بلژیکی"},
{id:5,name:"موچی وانیل",en:"Vanilla",emoji:"🍦",cat:"japan",price:79000,old:0,desc:"کرم وانیل ماداگاسکار، سبک و کلاسیک"},
{id:6,name:"موچی لوتوس",en:"Lotus",emoji:"🍪",cat:"special",price:98000,old:0,desc:"کرامبل لوتوس + کرم کارامل نمکی"},
{id:7,name:"موچی پسته زعفرانی",en:"Pistachio Saffron",emoji:"🌸",cat:"special",price:120000,old:135000,desc:"ویژه ایرانی! پسته اعلا + زعفران قائنات"},
{id:8,name:"موچی نوتلا",en:"Nutella",emoji:"🌰",cat:"choco",price:95000,old:0,desc:"مغز نوتلای دست‌ودلباز + فندق خردشده"},
];
let filter='all', cart=JSON.parse(localStorage.getItem('mochiCart')||'[]'), boxSel=[];
const fa=n=>Number(n).toLocaleString('fa-IR');
function setFilter(f,el){filter=f;document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));el.classList.add('active');renderProducts();}
function renderProducts(){
const q=document.getElementById('search').value.trim();
const grid=document.getElementById('productsGrid');
let list=products.filter(p=>(filter==='all'||p.cat===filter)&&(!q||p.name.includes(q)));
grid.innerHTML=list.map(p=>`
<div class="card"><div class="card-img">${p.emoji}${p.old?`<span class="off">٪${Math.round((1-p.price/p.old)*100)} تخفیف</span>`:''}</div>
<div class="card-body"><h3>${p.name}</h3><small>${p.en}</small><p class="desc">${p.desc}</p>
<div class="price-row"><div class="price">${p.old?`<s>${fa(p.old)}</s>`:''}<b>${fa(p.price)} تومان</b></div>
<button class="add" onclick="addToCart(${p.id})">+</button></div></div></div>`).join('')||'<p>محصولی پیدا نشد 🥲</p>';
}
function renderBoxPicker(){
document.getElementById('boxPicker').innerHTML=products.map(p=>`<div class="pick" id="pick${p.id}" onclick="togglePick(${p.id})"><div class="e">${p.emoji}</div><div style="font-size:12px;font-weight:700">${p.name}</div></div>`).join('');
}
function togglePick(id){
if(boxSel.includes(id)){boxSel=boxSel.filter(x=>x!==id);}else{if(boxSel.length>=6){toast('باکس فقط ۶تاییه! یکی را حذف کن');return;}boxSel.push(id);}
document.getElementById(`pick${id}`).classList.toggle('selected');
updateBox();
}
function updateBox(){
document.getElementById('boxProgress').style.width=(boxSel.length/6*100)+'%';
document.getElementById('boxText').textContent=`${fa(boxSel.length)} از ۶ انتخاب شده`;
let sum=boxSel.reduce((s,id)=>s+products.find(p=>p.id===id).price,0);
let off=Math.round(sum*0.9);
document.getElementById('boxPrice').textContent='قیمت: '+(boxSel.length?fa(off)+' تومان (با ۱۰٪ تخفیف)':'۰ تومان');
document.getElementById('boxList').innerHTML=boxSel.length?boxSel.map(id=>`<span>${products.find(p=>p.id===id).emoji} ${products.find(p=>p.id===id).name}</span>`).join(''):'<span>هنوز چیزی انتخاب نکردی...</span>';
}
function addBoxToCart(){
if(boxSel.length!==6){toast('لطفاً دقیقاً ۶ طعم انتخاب کن');return;}
let sum=Math.round(boxSel.reduce((s,id)=>s+products.find(p=>p.id===id).price,0)*0.9);
cart.push({id:'box'+Date.now(),name:'باکس ۶تایی سفارشی 🎁',emoji:'🎁',price:sum,qty:1});
saveCart();toast('باکس به سبد اضافه شد 🎁');boxSel=[];renderBoxPicker();updateBox();
}
function addToCart(id){let f=cart.find(c=>c.id===id);if(f)f.qty++;else{let p=products.find(x=>x.id===id);cart.push({...p,qty:1});}saveCart();toast('به سبد اضافه شد 🍡');}
function saveCart(){localStorage.setItem('mochiCart',JSON.stringify(cart));renderCart();}
function renderCart(){
document.getElementById('cartCount').textContent=fa(cart.reduce((s,c)=>s+c.qty,0));
let box=document.getElementById('cartItems');
if(!cart.length){box.innerHTML='<p style="text-align:center;color:#999">سبدت خالیه... یه موچی خوشمزه انتخاب کن 🍡</p>';}
else box.innerHTML=cart.map((c,i)=>`<div class="c-item"><div class="e">${c.emoji}</div><div style="flex:1"><b style="font-size:13px">${c.name}</b><div style="font-size:12px">${fa(c.price)} تومان</div><div class="qty"><button onclick="chg(${i},-1)">−</button>${fa(c.qty)}<button onclick="chg(${i},1)">+</button></div></div><button onclick="del(${i})" style="border:0;background:none;cursor:pointer">🗑</button></div>`).join('');
document.getElementById('cartTotal').textContent=fa(cart.reduce((s,c)=>s+c.price*c.qty,0))+' تومان';
}
function chg(i,d){cart[i].qty+=d;if(cart[i].qty<=0)cart.splice(i,1);saveCart();}
function del(i){cart.splice(i,1);saveCart();}
function toggleCart(o){document.getElementById('drawer').classList.toggle('open',o);document.getElementById('overlay').classList.toggle('show',o);}
function toast(t){let e=document.getElementById('toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200);}
function checkout(){
if(!cart.length){toast('سبد خالیه!');return;}
let n=document.getElementById('custName').value, ph=document.getElementById('custPhone').value;
if(!n||!ph){toast('نام و موبایل را وارد کن');return;}
let total=cart.reduce((s,c)=>s+c.price*c.qty,0);
let msg=`سلام موچی‌لند! 🍡%0Aسفارش جدید:%0A`+cart.map(c=>`• ${c.name} ×${c.qty}`).join('%0A')+`%0Aجمع: ${total} تومان%0Aنام: ${n}%0Aموبایل: ${ph}`;
window.open(`https://wa.me/98912xxxxxxx?text=${msg}`,'_blank');
cart=[];saveCart();toggleCart(false);toast('سفارشت ثبت شد! در واتساپ ادامه بده ✅');
}
window.addEventListener('scroll',()=>document.getElementById('navbar').style.boxShadow=scrollY>10?'0 8px 25px rgba(0,0,0,.08)':'none');
renderProducts();renderBoxPicker();renderCart();updateBox();