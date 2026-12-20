const $=id=>document.getElementById(id),box=$('box'),fa=n=>n.toLocaleString('fa-IR'),money=n=>fa(n*1000000)+' تومان',icon=n=>'<i data-lucide="'+n+'"></i>',btn=(s,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+s+'</button>',icons=()=>lucide.createIcons(),now=()=>Date.now()
let heavy=0,tab=0,fav=false,current=null,timer
const names=['تویوتا لندکروزر','بی‌ام‌و ۵۳۰i','کیا اسپورتیج','ولوو FH ۵۰۰','اسکانیا R ۴۵۰','بنز آکتروس'],tabs=['مزایده‌های فعال','آماده مزایده','دپوی خودروها']
function seed(){
return {logs:[],cars:Array.from({length:14},(_,i)=>{
let k=i<6?i:i<10?[1,2,4,5][i-6]:[0,2,3,5][i-10],p=[15800,7240,4610,9830,8650,9170][k]-(i>=6?250:0)
return {id:i,k,name:names[k],year:[2023,2019,2024,2022,2021,2022][k]-(i>=6?1:0),city:['تهران','اصفهان','شیراز'][k%3],km:12000+i*3200,p,stage:i<6?0:i<10?1:2,end:now()+[843,4873,9752][i%3]*1000,count:28-i,history:[['کاربر ۳۱',p],['کاربر ۱۲',p-10],['کاربر ۵۴',p-20]]}
})}}
let db=JSON.parse(localStorage.rahkar||'null')||seed(),cars=db.cars
function save(s){if(s&&typeof refreshDesk==='function'&&!$('desk').hidden)setTimeout(refreshDesk,0);if(s)db.logs.unshift(new Date().toLocaleString('fa-IR')+' · '+s);localStorage.rahkar=JSON.stringify(db)}
function msg(s){clearTimeout(timer);$('toast').textContent=s;timer=setTimeout(()=>$('toast').textContent='',3200)}
function show(title,body,id=null){current=id;box.classList.toggle('listing',id!==null);box.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('✕','box.close()')+'</div>'+body;if(!box.open)box.showModal();box.scrollTop=0;icons()}
box.onclose=()=>current=null
function home(h=heavy,t=0){$('desk').hidden=true;document.querySelector('main').hidden=false;window.scrollTo(0,0);heavy=h;tab=t;fav=false;$('query').value='';box.close();render()}
function favorites(){if(!$('desk').hidden)home();fav=!fav;$('query').value='';render()}
function like(i){cars[i].liked=!cars[i].liked;save();render()}
function photo(c,card=false){return '<div class="photo row" style="background-position:'+(c.k%2?93:7)+'% '+Math.floor(c.k/2)*50+'%">'+(card?'<span class="state'+c.stage+'">'+['زنده','به‌زودی','دپو','در بررسی','پایان‌یافته'][c.stage]+'</span>'+(!c.stage?'<div class="counter">'+icon('gavel')+fa(c.count)+' پیشنهاد</div>':'')+btn(icon('heart'),'event.stopPropagation();like('+c.id+')',c.liked?'liked':''):'')+'</div>'}
function meta(c){return '<div class="meta muted">'+[icon('calendar')+fa(String(c.year).replace(/\d/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x])),icon('gauge')+fa(c.km)+' کیلومتر',icon('map-pin')+c.city].map(x=>'<span>'+x+'</span>').join('')+'</div>'}
function price(c){return '<div class="row price"><p>'+[c.count?'بالاترین پیشنهاد':'قیمت پایه','قیمت پایه','آخرین پیشنهاد','','قیمت نهایی'][c.stage]+'</p><b>'+money(c.p)+'</b></div>'}
function render(){
document.querySelector('section').classList.toggle('truck',!!heavy)
$('saved').innerHTML=fav?'<h2>خودروهای نشان‌شده</h2>'+btn('بازگشت به نمایشگاه','home()'):''
let all=cars.filter(c=>+(c.k>=3)===heavy),active=all.filter(c=>!c.stage)
$('type').textContent=heavy?'سنگین':'سواری'
$('switcher').innerHTML=['سواری','سنگین'].map((s,i)=>btn(icon(i?'truck':'car-front')+s,'home('+i+')',heavy===i?'on':'')).join('')
$('stats').innerHTML=[[active.length,'مزایده فعال'],[active.reduce((s,c)=>s+c.count,0),'پیشنهاد ثبت‌شده'],[all.filter(c=>c.stage===1).length,'آماده مزایده']].map(([n,s])=>'<div><b>'+fa(n)+'</b>'+s+'</div>').join('')
$('tabs').innerHTML=tabs.map((s,i)=>btn(icon(['radio','clock','warehouse'][i])+s,'home(heavy,'+i+')',!fav&&tab===i?'on':'')).join('')
$('heart').className=fav?'liked':''
let list=(fav?cars.filter(c=>c.liked):all.filter(c=>c.stage===tab)).filter(c=>(c.name+c.city).includes($('query').value.trim())).sort((a,b)=>[a.end-b.end,a.p-b.p,b.p-a.p][$('sort').selectedIndex])
$('grid').innerHTML=list.map(c=>'<article onclick="detail('+c.id+')">'+photo(c,true)+'<div class="body"><div class="row"><h2>'+c.name+'</h2>'+(c.stage===0?clock(c):'')+'</div>'+meta(c)+price(c)+(c.stage===2?'<p>حداقل فروشنده '+money((c.reserve||c.p+300))+'</p>':'')+btn((!c.stage?'مشاهده و ثبت پیشنهاد':'مشاهده جزئیات')+icon('arrow-left'),'event.stopPropagation();detail('+c.id+')','primary')+'</div></article>').join('')||'<p>خودرویی پیدا نشد.</p>'
icons();tickClocks()}
function clock(c){return '<span class="time" data-end="'+c.end+'"></span>'}
function tickClocks(){document.querySelectorAll('[data-end]').forEach(el=>{let t=Math.max(0,Math.ceil((el.dataset.end-now())/1000));el.textContent=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(n=>('0'+n).slice(-2)).join(':').replace(/\d/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x])})}
function detail(i){
let c=cars[i],s=c.stage,action=(a,f)=>btn(a,f+'('+i+')','primary')
show(c.name,photo(c)+meta(c)+(c.report?'<p>کارشناسی · '+c.report+'</p>':'')+'<div class="row"><p>کد خودرو '+fa(4100+i)+' · '+(c.k>=3?'دیزلی':'بنزینی')+' · اتوماتیک</p>'+(!s?clock(c):'')+'</div>'+price(c)+
(!s?'<p>بیعانه آزمایشی '+money(c.deposit||100)+' · گام افزایش '+money(c.step||10)+'</p>'+( !db.verified?action('احراز هویت آزمایشی','verify'):!c.paid?action('پرداخت بیعانه آزمایشی','pay'):'<div class="step">'+btn(icon('plus'),'adjust('+(c.step||10)+')')+'<input id="amount"  aria-label="مبلغ به میلیون تومان" type="number" value="'+(c.p+(c.step||10))+'">'+btn(icon('minus'),'adjust(-'+(c.step||10)+')')+'</div><p id="preview">'+money(c.p+(c.step||10))+'</p>'+action('ثبت پیشنهاد به میلیون تومان','bid'))+btn(icon('timer')+'شبیه‌سازی ۱۵ ثانیه پایانی','shorten('+i+')','short'):
s===1?'<p>کارشناسی انجام شده · در انتظار شروع توسط دفتر مرکزی</p>'+action(c.watch?'لغو یادآوری':'یادآوری شروع مزایده','watchCar'):s===2||s===6?'<p>حداقل قیمت فروشنده '+money((c.reserve||c.p+300))+'</p>':s===4?'<p>'+result(c)+'</p>':'')+
([0,4].includes(s)?'<h3>سه پیشنهاددهنده برتر</h3>'+top3(c).map(([u,p])=>'<div class="row">'+u+'<b>'+money(p)+'</b></div>').join(''):'')+'<p id="note" role="status"></p>',i);if(box.querySelector('.short'))box.querySelector('.short').before(note);tickClocks()}
function top3(c){return c.history.filter(([u],i,a)=>a.findIndex(x=>x[0]===u)===i).slice(0,3)}
function result(c){return c.sold?'تسویه خارج از سامانه ثبت شد':now()>c.end+86400000?'مهلت پایان یافت': 'اولویت خرید با '+(top3(c)[c.rank]?.[0]||'هیچ‌کس')+' · نگهداری بیعانه سه نفر برتر تا ۲۴ ساعت'}
function adjust(d){$('amount').value=Math.max(cars[current].p+(cars[current].step||10),Number($('amount').value)+d);$('preview').textContent=money(+$('amount').value)}
box.addEventListener('input',e=>{if(e.target.id==='amount')$('preview').textContent=money(+e.target.value)})
function verify(i){db.verified=true;save('تأیید هویت آزمایشی');detail(i)}
function pay(i){cars[i].paid=true;cars[i].paidAt=now();save('مسدودی بیعانه '+cars[i].name);detail(i)}
function watchCar(i){cars[i].watch=!cars[i].watch;save();detail(i)}
function shorten(i){cars[i].end=now()+15000;save();detail(i)}
function offer(c,p,u){c.p=p;c.count++;c.history.unshift([u,p,now()]);let extra=c.end-now()<30000;if(extra)c.end+=(c.extension||60)*1000;save(u+' · '+c.name+' · '+money(p));render();return extra?' · زمان '+fa(c.extension||60)+' ثانیه تمدید شد':''}
function bid(i){let c=cars[i],p=Number($('amount').value);if(c.end<=now()||c.stage||!c.paid)return detail(i)
if(!Number.isSafeInteger(p)||p>1000000||p<c.p+(c.step||10))return $('note').textContent='مبلغ را به میلیون تومان، حداقل '+fa(c.p+(c.step||10))+' و حداکثر یک میلیون وارد کنید.'
let extra=offer(c,p,'شما');detail(i);$('note').textContent='پیشنهاد شما ثبت شد'+extra}
function guide(){show('راهنمای نسخه نمایشی','<p>یک خودرو انتخاب کنید، هویت و بیعانه را آزمایشی تأیید کنید و قیمت را به میلیون تومان وارد کنید. پیشنهاد در ۳۰ ثانیه پایانی، زمان را یک دقیقه تمدید می‌کند.</p><p>رقبا شبیه‌سازی شده‌اند. داده‌ها فقط در همین مرورگر ذخیره می‌شوند. هیچ پول یا پیامکی ارسال نمی‌شود.</p>'+btn('شروع دوباره دمو','localStorage.removeItem(&quot;rahkar&quot;);location.reload()'))}
setInterval(()=>{tickClocks();cars.forEach(c=>{if(!c.stage&&c.end<=now()){c.stage=4;c.rank=0;if(!c.count||c.p<(c.reserve||0))c.stage=2;save('پایان '+c.name);render();if(current===c.id)detail(c.id);refreshDesk()}})},500)
setInterval(()=>{let pool=cars.filter(c=>!c.stage&&c.end-now()>30000&&c.history[0]?.[0]!=='شما'&&c.p+(c.step||10)<=1000000&&+(c.k>=3)===heavy);if(!pool.length)return;let c=pool[Math.floor(Math.random()*pool.length)];offer(c,c.p+(c.step||10),'کاربر '+fa(100+c.count));if(current===c.id){let v=$('amount')?.value;detail(c.id);if(v&&$('amount'))$('amount').value=v;$('note').textContent='قیمت جدید دریافت شد'}},25000)
save();render()
if(!cars.some(c=>c.stage===0&&c.end>now())){for(let c of seed().cars.slice(0,6)){c.id=cars.length;cars.push(c)}save();render()}


