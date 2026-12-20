const $=id=>document.getElementById(id),box=$('box'),fa=n=>n.toLocaleString('fa-IR'),money=n=>fa(n*1000000)+' تومان',icon=n=>'<i data-lucide="'+n+'"></i>',btn=(s,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+s+'</button>',icons=()=>lucide.createIcons(),now=()=>Date.now()
let heavy=0,tab=0,fav=false,current=null,timer
const names=['تویوتا لندکروزر','بی‌ام‌و ۵۳۰i','کیا اسپورتیج','ولوو FH ۵۰۰','اسکانیا R ۴۵۰','بنز آکتروس'],tabs=['مزایده‌های فعال','آماده مزایده','دپوی خودروها']
function seed(){
return {logs:[],cars:Array.from({length:14},(_,i)=>{
let k=i<6?i:i<10?[1,2,4,5][i-6]:[0,2,3,5][i-10],p=[15800,7240,4610,9830,8650,9170][k]-(i>=6?250:0)
return {id:i,k,name:names[k],year:[2023,2019,2024,2022,2021,2022][k]-(i>=6?1:0),city:['تهران','اصفهان','شیراز'][k%3],km:12000+i*3200,p,stage:i<6?0:i<10?1:2,end:now()+[843,4873,9752][i%3]*1000,count:28-i,history:[['کاربر ۳۱',p],['کاربر ۱۲',p-10],['کاربر ۵۴',p-20]]}
})}}
let db=JSON.parse(localStorage.rahkar||'null')||seed(),cars=db.cars
function save(s){if(s)db.logs.unshift(new Date().toLocaleTimeString('fa-IR')+' · '+s);localStorage.rahkar=JSON.stringify(db)}
function msg(s){clearTimeout(timer);$('toast').textContent=s;timer=setTimeout(()=>$('toast').textContent='',3200)}
function show(title,body,id=null){current=id;box.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('✕','box.close()')+'</div>'+body;if(!box.open)box.showModal();box.scrollTop=0;icons()}
box.onclose=()=>current=null
function home(h=heavy,t=0){heavy=h;tab=t;fav=false;$('query').value='';box.close();render()}
function favorites(){fav=!fav;$('query').value='';render()}
function like(i){cars[i].liked=!cars[i].liked;save();render()}
function photo(c,card=false){return '<div class="photo row" style="background-position:'+(c.k%2?93:7)+'% '+Math.floor(c.k/2)*50+'%">'+(card?'<span>'+['زنده','به‌زودی','دپو','در بررسی','پایان‌یافته'][c.stage]+'</span>'+btn(icon('heart'),'event.stopPropagation();like('+c.id+')',c.liked?'liked':''):'')+'</div>'}
function meta(c){return '<div class="meta muted">'+[icon('calendar')+fa(String(c.year).replace(/\d/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x])),icon('gauge')+fa(c.km)+' کیلومتر',icon('map-pin')+c.city].map(x=>'<span>'+x+'</span>').join('')+'</div>'}
function price(c){return '<div class="row price"><p>'+[c.count?'بالاترین پیشنهاد':'قیمت پایه','قیمت پایه','آخرین پیشنهاد','','قیمت نهایی'][c.stage]+'</p><b>'+money(c.p)+'</b></div>'}
function render(){
let all=cars.filter(c=>+(c.k>=3)===heavy),active=all.filter(c=>!c.stage)
$('type').textContent=heavy?'سنگین':'سواری'
$('switcher').innerHTML=['سواری','سنگین'].map((s,i)=>btn(icon(i?'truck':'car-front')+s,'home('+i+')',heavy===i?'on':'')).join('')
$('stats').innerHTML=[[active.length,'مزایده فعال'],[active.reduce((s,c)=>s+c.count,0),'پیشنهاد ثبت‌شده'],[all.filter(c=>c.stage===1).length,'آماده مزایده']].map(([n,s])=>'<div><b>'+fa(n)+'</b>'+s+'</div>').join('')
$('tabs').innerHTML=tabs.map((s,i)=>btn(icon(['radio','clock','warehouse'][i])+s,'home(heavy,'+i+')',!fav&&tab===i?'on':'')).join('')
$('heart').className=fav?'liked':''
let list=(fav?cars.filter(c=>c.liked):all.filter(c=>c.stage===tab)).filter(c=>(c.name+c.city).includes($('query').value.trim())).sort((a,b)=>[a.end-b.end,a.p-b.p,b.p-a.p][$('sort').selectedIndex])
$('grid').innerHTML=list.map(c=>'<article onclick="detail('+c.id+')">'+photo(c,true)+'<div class="body"><div class="row"><h2>'+c.name+'</h2>'+(c.stage===0?clock(c):'')+'</div>'+meta(c)+price(c)+(c.stage===2?'<p>حداقل فروشنده '+money(c.p+300)+'</p>':'')+btn((!c.stage?'مشاهده و ثبت پیشنهاد':'مشاهده جزئیات')+icon('arrow-left'),'event.stopPropagation();detail('+c.id+')','primary')+'</div></article>').join('')||'<p>خودرویی پیدا نشد.</p>'
icons();tickClocks()}
function clock(c){return '<span class="time" data-end="'+c.end+'"></span>'}
function tickClocks(){document.querySelectorAll('[data-end]').forEach(el=>{let t=Math.max(0,Math.ceil((el.dataset.end-now())/1000));el.textContent=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(n=>('0'+n).slice(-2)).join(':').replace(/\d/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x])})}
function detail(i){
let c=cars[i],s=c.stage,action=(a,f)=>btn(a,f+'('+i+')','primary')
show(c.name,photo(c)+meta(c)+'<div class="row"><p>کد خودرو '+fa(4100+i)+' · '+(c.k>=3?'دیزلی':'بنزینی')+' · اتوماتیک</p>'+(!s?clock(c):'')+'</div>'+price(c)+
(!s?'<p>بیعانه آزمایشی ۱۰۰ میلیون تومان · گام افزایش ۱۰ میلیون تومان</p>'+( !db.verified?action('احراز هویت آزمایشی','verify'):!c.paid?action('پرداخت بیعانه آزمایشی','pay'):'<input id="amount" aria-label="مبلغ به میلیون تومان" type="number" value="'+(c.p+10)+'">'+action('ثبت پیشنهاد به میلیون تومان','bid'))+action('شبیه‌سازی ۱۵ ثانیه پایانی','shorten'):
s===1?'<p>کارشناسی انجام شده · در انتظار شروع توسط دفتر مرکزی</p>'+action(c.watch?'لغو یادآوری':'یادآوری شروع مزایده','watchCar'):s===2?'<p>حداقل قیمت فروشنده '+money(c.p+300)+'</p>':s===4?'<p>'+result(c)+'</p>':'')+
([0,4].includes(s)?'<h3>سه پیشنهاددهنده برتر</h3>'+top3(c).map(([u,p])=>'<div class="row">'+u+'<b>'+money(p)+'</b></div>').join(''):'')+'<p id="note" role="status"></p>',i);tickClocks()}
function top3(c){return c.history.filter(([u],i,a)=>a.findIndex(x=>x[0]===u)===i).slice(0,3)}
function result(c){return c.sold?'تسویه خارج از سامانه ثبت شد':now()>c.end+86400000?'مهلت پایان یافت': 'اولویت خرید با '+(top3(c)[c.rank]?.[0]||'هیچ‌کس')+' · نگهداری بیعانه سه نفر برتر تا ۲۴ ساعت'}
function verify(i){db.verified=true;save('تأیید هویت آزمایشی');detail(i)}
function pay(i){cars[i].paid=true;save('مسدودی بیعانه '+cars[i].name);detail(i)}
function watchCar(i){cars[i].watch=!cars[i].watch;save();detail(i)}
function shorten(i){cars[i].end=now()+15000;save();detail(i)}
function offer(c,p,u){c.p=p;c.count++;c.history.unshift([u,p]);let extra=c.end-now()<30000;if(extra)c.end+=60000;save(u+' · '+c.name+' · '+money(p));render();return extra?' · زمان یک دقیقه تمدید شد':''}
function bid(i){let c=cars[i],p=Number($('amount').value);if(c.end<=now()||c.stage||!c.paid)return detail(i)
if(!Number.isSafeInteger(p)||p>1000000||p<c.p+10)return $('note').textContent='مبلغ را به میلیون تومان، حداقل '+fa(c.p+10)+' و حداکثر یک میلیون وارد کنید.'
let extra=offer(c,p,'شما');detail(i);$('note').textContent='پیشنهاد شما ثبت شد'+extra}
function guide(){show('راهنمای نسخه نمایشی','<p>یک خودرو انتخاب کنید، هویت و بیعانه را آزمایشی تأیید کنید و قیمت را به میلیون تومان وارد کنید. پیشنهاد در ۳۰ ثانیه پایانی، زمان را یک دقیقه تمدید می‌کند.</p><p>رقبا شبیه‌سازی شده‌اند. داده‌ها فقط در همین مرورگر ذخیره می‌شوند. هیچ پول یا پیامکی ارسال نمی‌شود.</p>'+btn('شروع دوباره دمو','localStorage.removeItem(&quot;rahkar&quot;);location.reload()'))}
function panel(r){
let list=cars.filter(c=>r===0?c.paid||c.watch:r===1?c.created:r===2?[1,3,4].includes(c.stage):false)
show('پنل کاربری · دمو','<div class="row">'+['خریدار','نماینده','مدیر','ناظر'].map((s,i)=>btn(s,'panel('+i+')',i===r?'primary':'')).join('')+'</div>'+
(r===1?'<p>ثبت آگهی با مشخصات نمونه</p><select id="model">'+names.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select>'+btn('ارسال به دفتر مرکزی','createAd()'):r===3?'<h3>سوابق فعالیت</h3>'+db.logs.slice(0,40).map(l=>'<p>'+l+'</p>').join(''):r===0?'<h3>مزایده‌های من</h3>':'<h3>دفتر مرکزی</h3>')+
(list.map(c=>'<div class="row"><b>'+c.name+' · '+fa(4100+c.id)+'</b>'+btn(['فعال','آماده','دپو','در بررسی','نتیجه'][c.stage],'detail('+c.id+')')+'</div>'+
(r===2?c.stage===4?'<p>'+result(c)+'</p>'+(!c.sold&&top3(c)[c.rank]&&now()<c.end+86400000?btn('انتقال به نفر بعد','manage('+c.id+',1)')+btn('ثبت تسویه','manage('+c.id+',2)'):''):btn(c.stage===3?'تأیید آگهی':'شروع مزایده','manage('+c.id+',0)'):r===0?'<p>'+(c.paid?'بیعانه '+(c.stage===4&&(c.sold||now()>c.end+86400000||!top3(c).some(x=>x[0]==='شما') )?'آزاد':'مسدود'):c.stage===1?'یادآوری فعال':'مزایده آغاز شد')+'</p>':'')).join('')||(r!==3?'<p>هنوز موردی ثبت نشده است.</p>':''))+btn('راهنما و بازنشانی','guide()'))}
function createAd(){let k=+$('model').value;cars.push({...cars[k],id:cars.length,stage:3,created:true,liked:false,watch:false,paid:false,count:0,history:[]});save('ثبت آگهی '+names[k]);panel(1)}
function manage(i,a){let c=cars[i];if(a===1)c.rank++;else if(a===2)c.sold=true;else if(c.stage===3)c.stage=1;else{c.stage=0;c.end=now()+3600000;c.count=0;c.history=[]}save('مدیریت '+c.name+' · '+(a===1?'انتقال':a===2?'تسویه':c.stage?'تأیید':'شروع'));render();panel(2)}
setInterval(()=>{tickClocks();cars.forEach(c=>{if(!c.stage&&c.end<=now()){c.stage=4;c.rank=0;save('پایان '+c.name);render();if(current===c.id)detail(c.id)}})},500)
setInterval(()=>{let pool=cars.filter(c=>!c.stage&&c.end-now()>30000&&c.history[0]?.[0]!=='شما'&&+(c.k>=3)===heavy);if(!pool.length)return;let c=pool[Math.floor(Math.random()*pool.length)];offer(c,c.p+10,'کاربر '+fa(100+c.count));if(current===c.id){let v=$('amount')?.value;detail(c.id);if(v&&$('amount'))$('amount').value=v;$('note').textContent='قیمت جدید دریافت شد'}},25000)
save();render()
if(!cars.some(c=>c.stage===0&&c.end>now())){db=seed();cars=db.cars;save();render()}
