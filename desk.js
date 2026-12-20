const desk=$('desk'),roles=['خریدار','نماینده','مدیر مرکزی','ناظر'],ident=['علی احمدی','نمایندگی تهران','دفتر مرکزی','ناظر سامانه']
const sections=[
['پیشخوان','مزایده‌های من','بیعانه‌ها','نشان‌شده‌ها','اعلان‌ها','پروفایل و احراز هویت'],
['پیشخوان','آگهی‌های من','ثبت خودرو','خریداران','پیام‌ها'],
['پیشخوان','بررسی آگهی‌ها','کنترل مزایده','نتایج و تسویه','خریداران','گزارش مالی','تنظیمات'],
['پیشخوان','گزارش رویدادها','تاریخچه پیشنهادها','تراکنش‌ها','نتایج معاملات']]
const glyph=[['layout-dashboard','gavel','wallet','heart','bell','user-round'],['layout-dashboard','car','plus-circle','users','mail'],['layout-dashboard','clipboard-check','timer','handshake','users','wallet','settings'],['layout-dashboard','history','gavel','wallet','file-check']]
let role=0,page=0
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const tag=(s,w=false)=>'<span class="tag '+(w?'wait':'')+'">'+s+'</span>', act=(s,f,p=false)=>btn(s,f,p?'primary':''), go=(s,n)=>act(s,'panel('+role+','+n+')',true)
const stamp=t=>new Date(t).toLocaleString('fa-IR',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})
if(!db.users){
db.users=[{name:'علی احمدی',code:'۱۰۲۱'},{name:'سارا رضایی',code:'۱۰۲۲',ok:true},{name:'مجید کرمی',code:'۱۰۲۳'}]
db.settings={deposit:100,step:10,extension:60}
for(let [k,stage] of [[0,3],[4,4],[2,1]]){
 let c={...cars[k],year:cars[k].year-2,id:cars.length,created:true,stage,rank:0,liked:false,watch:false,paid:stage===4,end:now()-3600000,paidAt:now()-7200000,report:'بدون رنگ، سلامت فنی تأیید شده'}
 if(stage===4){c.history=[['کاربر ۳۱',c.p],['شما',c.p-10],['کاربر ۱۲',c.p-20]];c.deposit=100}
 else{c.history=[];c.count=0}
 cars.push(c)
}
db.logs.unshift('ثبت پرونده نمونه · نمایندگی تهران','مسدودی بیعانه آزمایشی · اسکانیا','تکمیل کارشناسی · کیا اسپورتیج')
save();render()}
function panel(r=0,n=0){role=r;page=n;box.close();document.querySelector('main').hidden=true;desk.hidden=false;draw();window.scrollTo(0,0)}
function refreshDesk(){if(!desk.hidden&&!desk.querySelector('form')&&!desk.querySelector('#logSearch'))draw()}
box.addEventListener('close',refreshDesk)
function released(c){return c.stage===2||c.stage===6||c.stage===4&&(c.sold||now()>c.end+86400000||!top3(c).slice(c.rank).some(x=>x[0]==='شما'))}
const stages=['در حال برگزاری','آماده مزایده','دپو','در انتظار بررسی','پایان‌یافته','نیاز به اصلاح','بازنشر شده']
function stats(data){return '<div class="metrics">'+data.map(([i,t,v])=>'<div class="metric">'+icon(i)+'<div><p>'+t+'</p><b>'+fa(v)+'</b></div></div>').join('')+'</div>'}
function sheet(title,body){return '<div class="sheet"><h3>'+title+'</h3>'+(body||'<div class="blank">'+icon('inbox')+'<p>هنوز موردی در این بخش ندارید.</p>'+act('رفتن به نمایشگاه','home()')+'</div>')+'</div>'}
function row(t,d='',a='',img=''){return '<div class="record">'+img+'<div><b>'+t+'</b><p>'+d+'</p></div><div class="actions">'+a+'</div></div>'}
function vehicle(c,a='',desc=''){return row(c.name+' · '+fa(4100+c.id),desc||fa(c.year)+' | '+c.city+' | '+money(c.p),tag(c.sold?'تسویه شده':stages[c.stage],c.stage===3||c.stage===5)+a,photo(c))}
const view=c=>act('جزئیات','detail('+c.id+')'),see=c=>vehicle(c,view(c)),join=(list,fn)=>list.map(fn).join('')
function draw(){
let r=role,n=page,items=sections[r],mine=cars.filter(c=>c.paid||c.watch),active=cars.filter(c=>!c.stage),ads=cars.filter(c=>c.created),paid=cars.filter(c=>c.paid),held=paid.filter(c=>!released(c)),pending=cars.filter(c=>c.stage===3),ended=cars.filter(c=>c.stage===4),liked=cars.filter(c=>c.liked),ready=cars.filter(c=>c.stage===1),body=''
let title=items[n],person=r?ident[r]:esc(db.users[0].name)
let numbers=[
[['gavel','مزایده‌های من',mine.length],['wallet','بیعانه مسدود',held.length],['heart','نشان‌شده‌ها',liked.length]],
[['car','کل آگهی‌ها',ads.length],['clock','در انتظار بررسی',pending.length],['users','خریداران',db.users.length]],
[['radio','مزایده فعال',active.length],['clock','صف بررسی',pending.length],['handshake','تسویه شده',ended.filter(c=>c.sold).length]],
[['history','رویدادها',db.logs.length],['wallet','تراکنش بیعانه',paid.length],['gavel','مزایده فعال',active.length]]][r]
let notices=mine.map(c=>row(c.name,c.stage===4?result(c):c.stage===1?'یادآوری شروع فعال است':c.stage===2?'خودرو به دپو منتقل شد':c.history[0]?.[0]==='شما'?'پیشنهاد شما در رتبه اول است':c.paid?'بیعانه ثبت شده · بالاترین قیمت '+money(c.p):'مزایده آغاز شد',view(c))).join('')
let finance=()=>sheet('بیعانه‌های خریدار نمونه',row('جمع مبالغ مسدود',money(held.reduce((s,c)=>s+(c.deposit||100),0)),tag('آزمایشی'))+join(paid,c=>row(c.name+' · '+money(c.deposit||100),stamp(c.paidAt||now())+' · کد '+fa(81000+c.id),tag(released(c)?'آزاد شده':'مسدود',!released(c))+view(c))))
let people=()=>sheet('خریداران', (r===1?act('ثبت خریدار جدید','newUser()',true):'')+db.users.map((u,i)=>row(esc(u.name),'کد عضویت '+esc(u.code),tag((i?u.ok:db.verified)?'احراز شده':'در انتظار احراز',!(i?u.ok:db.verified))+(!i?act('پنل خریدار','panel(0,5)'):!u.ok?act('تکمیل آزمایشی','approveUser('+i+')'):''))).join(''))
let review=c=>vehicle(c,act('بررسی پرونده','review('+c.id+')',true))
let records=()=>sheet('سوابق معاملات',join(ended,c=>vehicle(c,act('مشاهده نتیجه','detail('+c.id+')')+(r===2&&!c.sold&&top3(c)[c.rank]&&now()<c.end+86400000?act('تعیین تکلیف','settle('+c.id+')',true):''),result(c)+(c.receipt?' · رسید '+esc(c.receipt):''))))
if(!n){
body='<div class="lead"><div><h2>'+person+'، خوش آمدید</h2><p>'+['پیشنهادها و وضعیت خرید خود را پیگیری کنید.','آگهی خودرو را برای بررسی دفتر مرکزی ارسال کنید.','از بررسی پرونده تا تسویه معامله را مدیریت کنید.','سوابق مزایده‌ها و گردش بیعانه‌ها را بررسی کنید.'][r]+'</p></div>'+[act('مشاهده نمایشگاه','home()'),go('ثبت خودرو',2),go('بررسی آگهی‌ها',1),go('گزارش رویدادها',1)][r]+'</div>'+stats(numbers)
body+=[sheet('آخرین فعالیت‌های من',notices)+sheet('مزایده‌های فعال',join(active.slice(0,3),see)),sheet('آگهی‌های اخیر',join(ads.slice().reverse().slice(0,5),see)),sheet('در انتظار تأیید شما',join(pending,review))+sheet('آماده شروع',join(ready.slice(0,3),see)),sheet('آخرین رویدادها',join(db.logs.slice(0,7),l=>row(esc(l))))][r]
}else if(!r){
if(n===1)body=sheet(title,join(mine,c=>vehicle(c,view(c),[c.history.find(x=>x[0]==='شما')].map(x=>x?'پیشنهاد من · '+money(x[1]):c.watch?'یادآوری فعال':'بیعانه پرداخت شد').join(''))))
if(n===2)body=finance()
if(n===3)body=sheet(title,join(liked,c=>vehicle(c,view(c)+act('حذف','like('+c.id+');draw()'))))
if(n===4)body=sheet(title,notices)
if(n===5)body=sheet(title,row(person,'کد عضویت '+db.users[0].code,tag(db.verified?'احراز شده':'در انتظار تأیید',!db.verified))+form('profileSave',field('نام نمایشی','username',db.users[0].name,'text')+'<p class="wide">فقط از اطلاعات ساختگی استفاده کنید. هیچ مدرکی ارسال نمی‌شود.</p>',db.verified?'ذخیره تغییرات':'ذخیره و احراز هویت آزمایشی'))
}else if(r===1){
if(n===1)body=sheet(title,join(ads.slice().reverse(),c=>vehicle(c,[3,5].includes(c.stage)?act('ویرایش','editAd('+c.id+')'):view(c),c.reason?esc(c.reason):'')))
if(n===2)body=sheet(title,adForm())
if(n===3)body=people()
if(n===4)body=sheet(title,join(ads.slice().reverse(),c=>row(c.name,stages[c.stage]+' · '+(c.reason?esc(c.reason):'پرونده '+fa(4100+c.id)),c.stage===5?act('اصلاح','editAd('+c.id+')'):view(c))))
}else if(r===2){
if(n===1)body=sheet(title,join(pending,review))
if(n===2)body=sheet('آماده شروع',join(ready,c=>vehicle(c,act('شروع مزایده','launch('+c.id+')',true))))+sheet('مزایده‌های فعال',join(active,c=>vehicle(c,clock(c)+act('کنترل','control('+c.id+')'))))+sheet('دپوی خودروها',join(cars.filter(c=>c.stage===2),c=>vehicle(c,act('برگزاری مجدد','launch('+c.id+')'))))
if(n===3)body=records()
if(n===4)body=people()
if(n===5)body=finance()+records()
if(n===6)body=sheet(title,form('settingsSave',field('بیعانه (میلیون تومان)','deposit',db.settings.deposit)+field('گام افزایش (میلیون تومان)','step',db.settings.step)+field('تمدید (ثانیه)','extension',db.settings.extension)+'<p class="wide">این مقادیر برای مزایده‌هایی که از این پس شروع می‌کنید اعمال می‌شوند.</p>','ذخیره تنظیمات'))
}else{
if(n===1||n===2){let lines=n===1?db.logs:cars.flatMap(c=>c.history.map(([u,p,t])=>c.name+' · '+u+' · '+money(p)+' · '+(t?stamp(t):'نمونه اولیه')))
body=sheet(title,'<div class="block"><label>'+icon('search')+'<input id="logSearch" placeholder="جستجو در سوابق" oninput="searchLog(this.value)"></label>'+act('خروجی CSV','downloadLog()')+'</div><div id="lines">'+join(lines,l=>row(esc(l)))+'</div>')}
if(n===3)body=finance()
if(n===4)body=records()
}
desk.innerHTML='<div class="block"><div class="roles">'+roles.map((v,i)=>btn(icon(['user-round','store','shield-check','eye'][i])+v,'panel('+i+')',i===r?'on':'')).join('')+'</div>'+btn('بازگشت به نمایشگاه'+icon('arrow-left'),'home()')+'</div><div class="shell"><aside class="menu"><div class="profile">'+icon('circle-user-round')+'<div><b>'+person+'</b><p>'+roles[r]+' · نسخه نمایشی</p></div></div>'+items.map((v,i)=>btn(icon(glyph[r][i])+v,'panel('+r+','+i+')',n===i?'on':'')).join('')+btn(icon('circle-help')+'راهنما','guide()')+'</aside><div class="content">'+body+'</div></div>';icons();tickClocks();desk.querySelector('.menu .on')?.scrollIntoView({block:'nearest',inline:'nearest'})}
function searchLog(v){document.querySelectorAll('#lines .record').forEach(el=>el.style.display=el.textContent.includes(v)?'':'none')}
function downloadLog(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+Array.from(document.querySelectorAll('#lines .record')).filter(el=>el.style.display!=='none').map(el=>'"'+el.innerText.trim().replaceAll('"','""')+'"').join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='rahkar.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}


