function field(t,k,v='',type='number',min=1,max=1000000){return '<label>'+t+'<input required name="'+k+'" value="'+esc(v)+'" type="'+type+'" '+(type==='number'?'min="'+min+'" max="'+max+'"':'maxlength="55" pattern=".*\\S.*"')+'></label>'}
function form(handler,fields,submit,i=-1){return '<form class="form" onsubmit="event.preventDefault();'+handler+'(Object.fromEntries(new FormData(this)),'+i+')">'+fields+'<button class="primary">'+submit+'</button></form>'}
function finish(s,n=page){save(roles[role]+' · '+s);render();panel(role,n);msg(s)}
function profileSave(d){db.users[0].name=d.username.trim();db.verified=true;finish('پروفایل تأیید شد')}
function settingsSave(d){db.settings={step:+d.step,deposit:+d.deposit,extension:+d.extension};finish('تنظیمات ذخیره شد')}
function newUser(){show('عضویت آزمایشی',form('userSave',field('نام مستعار','name','','text')+'<p>کد عضویت به صورت خودکار ساخته می‌شود.</p>','ثبت خریدار'))}
function userSave(d){db.users.push({name:d.name.trim(),code:fa(1021+db.users.length)});finish('خریدار ثبت شد')}
function approveUser(i){db.users[i].ok=true;finish('احراز آزمایشی عضو '+db.users[i].code)}
function adForm(i=-1){let c=cars[i]||{k:0,year:2023,km:10000,city:'تهران',p:8000}
return form('adSave','<label class="wide">مدل و تصویر نمونه<select name="k">'+names.map((x,j)=>'<option value="'+j+'" '+(j===c.k?'selected':'')+'>'+x+'</option>').join('')+'</select></label>'+field('سال میلادی','year',c.year,'number',1950,2030)+field('کارکرد (کیلومتر)','km',c.km,'number',0,5000000)+field('شهر','city',c.city,'text')+field('قیمت پایه (میلیون تومان)','p',c.p,'number',1,990000)+field('حداقل فروش (میلیون تومان)','reserve',c.reserve||c.p)+field('گزارش کارشناسی','report',c.report||'بدون رنگ','text'),'ارسال به دفتر مرکزی',i)}
function editAd(i){show('ویرایش آگهی',adForm(i))}
function adSave(d,i){let k=+d.k,id=i<0?cars.length:i;cars[id]={id,k,name:names[k],year:+d.year,km:+d.km,p:+d.p,reserve:+d.reserve,report:esc(d.report),city:esc(d.city),created:true,stage:3,history:[],count:0};finish('ارسال آگهی '+fa(4100+id),1)}
function review(i){let c=cars[i];show('بررسی '+c.name,photo(c)+meta(c)+price(c)+'<p>حداقل فروش '+money(c.reserve||c.p)+' · '+c.report+'</p>'+act('تأیید آگهی','acceptAd('+i+')',true)+form('rejectAd',field('علت بازگشت','reason','تکمیل گزارش کارشناسی','text'),'بازگشت برای اصلاح',i))}
function acceptAd(i){cars[i].stage=1;finish('تأیید آگهی '+fa(4100+i),2)}
function rejectAd(d,i){cars[i].stage=5;cars[i].reason=d.reason;finish('بازگشت آگهی '+fa(4100+i))}
function launch(i){let c=cars[i];show('شروع مزایده '+c.name,form('launchSave',field('مدت (دقیقه)','minutes',30,'number',1,1440)+field('قیمت پایه (میلیون)','p',c.p,'number',1,990000)+field('حداقل فروش (میلیون)','reserve',c.reserve||c.p)+'<p>بیعانه '+money(db.settings.deposit)+'<br>گام '+money(db.settings.step)+'</p>','شروع و انتشار',i))}
function launchSave(d,i){let c=cars[i];if(c.stage===2){c={...c,id:cars.length,paid:false,watch:false,liked:false};cars.push(c);cars[i].stage=6}
Object.assign(c,db.settings,{stage:0,end:now()+60000*d.minutes,p:+d.p,reserve:+d.reserve,history:[],count:0,rank:0});finish('شروع مزایده '+c.name)}
function control(i){let c=cars[i];show(c.name,clock(c)+price(c)+act('تمدید پنج دقیقه‌ای','extendAuction('+i+')',true)+act('پایان مزایده و محاسبه نتیجه','endAuction('+i+')'))}
function extendAuction(i){if(cars[i].stage)return box.close();cars[i].end+=300000;finish('تمدید '+cars[i].name)}
function endAuction(i){let c=cars[i];if(c.stage)return box.close();c.end=now();c.stage=c.count&&c.p>=(c.reserve||0)?4:2;c.rank=0;finish(c.stage===4?'نتیجه ثبت شد':'انتقال به دپو',c.stage===4?3:2)}
function settle(i){let c=cars[i],winner=top3(c)[c.rank];show(c.name,'<p>'+result(c)+'</p>'+row(winner[0],money(winner[1]))+form('receiptSave',field('شناسه رسید نمونه','receipt','RH-'+(8100+i),'text')+'<p>تسویه خارج از سامانه</p>','ثبت تسویه',i)+act('انصراف و انتقال به نفر بعد','transfer('+i+')'))}
function transfer(i){let c=cars[i];c.rank++;if(!top3(c)[c.rank]||top3(c)[c.rank][1]<(c.reserve||0))c.stage=2;finish(c.stage===2?'انتقال به دپو':'انتقال اولویت خرید '+c.name)}
function receiptSave(d,i){let c=cars[i];c.sold=true;c.receipt=d.receipt;c.p=top3(c)[c.rank][1];finish('تسویه '+c.name+' · '+money(c.p))}

