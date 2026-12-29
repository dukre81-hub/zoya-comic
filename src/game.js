const $=s=>document.querySelector(s),fresh=()=>({v:1,id:1,line:0,a:{},sound:false,returnTo:null})
let s=fresh(),ctx,edited,shown=false
try{let o=JSON.parse(sessionStorage.zoya);if(o?.v===1)s=o}catch{}
const B=(key,label,c='')=>'<button data-k="'+key+'" class="'+c+'">'+label+'</button>',P=(k,l)=>B(k,l,'primary'),row=(k,list,sel)=>list.map((l,i)=>B(k+i,l,sel===i?'selected':'')).join(''),note=t=>'<p>'+t+'</p>'
const cards=['Луна','Император','Колесница'],cq=['Что ты сейчас додумываешь?','В чём тебе нужна определённость?','Куда ты сама хочешь двигаться?'],runes=['Райдо','Иса','Гебо'],rq=['Куда ведёт этот разговор?','Что изменится, если ответить утром?','Что каждый из вас вкладывает в отношения?'],intent=['Взять паузу','Сказать прямо','Уделить время себе'],tags=['Я могу ответить завтра','Я могу спросить, чего он хочет','Я могу выбрать вечер для себя'],colors=['Мёд','Слива','Бирюза'],wax=['Сердце','Ухо','Пельмень','Вижу своё'],themes=['Отношения','Деньги','Работа','Свой вопрос'],questions=['О чём я пока только догадываюсь, хотя могу спросить прямо?','Какое решение о деньгах я откладываю и чего опасаюсь?','Что я хочу изменить в своём рабочем дне в первую очередь?','Что в этой ситуации мне уже ясно, а в чём хочется разобраться?'],services=config.services,desc=['Какой вопрос тебе хочется задать снова и снова? Давай начнём с него.','Можно взять один символ и обсудить, какие мысли он вызывает именно у тебя.','Какое намерение тебе важно сохранить? С него начинается выбор свечи.','Если тебе интересны отливки, я расскажу, как проходит работа и как я рассматриваю фигуры.']
function link(t){let u=(config.telegramUsername||'').replace(/^@/,'');return /^[a-z0-9_]+$/i.test(u)?'https://t.me/'+u+'?text='+encodeURIComponent(t):''}
function draft(){let {theme:t,tool:i}=s.a;return 'Зоя, здравствуйте! Я прошла комикс про Анжелу и Кешу. '+(t==null?'':t===3?'У меня свой вопрос. ':'Моя тема — '+themes[t].toLowerCase()+'. ')+(i==null?'':'Меня интересуют '+services[i].toLowerCase()+'. ')+'Хочу узнать, как проходит консультация и сколько она стоит'}
function offer(){let t=s.a.theme;return '<section><b>'+config.displayName+'</b>'+note('А какой вопрос привёл сюда тебя? Выбери конверт. Внутри есть подсказка, с чего начать разговор.')+row('theme',themes.map(x=>'✉ '+x),t)+(t==null?'':note(questions[t])+B('question','Скопировать вопрос'))+'<h2>Обсудим твою историю?</h2>'+(config.portrait?'<img width="90" src="'+config.portrait+'">':'')+note('Я Зоя. Напиши, что у тебя происходит. Обсудим, с какого вопроса начать, какой формат тебе подойдёт и сколько стоит консультация.')+[config.consultationFormat,config.duration,config.price].filter(Boolean).join(' · ')+'<textarea aria-label="Сообщение Зое"></textarea><div>'+P('send',link('')?'Зоя, у меня к тебе есть вопрос':'Скопировать вопрос для Зои')+note(link('')?'Откроется Telegram. Текст можно изменить перед отправкой':'Контакт Зои пока не добавлен')+B('copy','Скопировать сообщение')+B('reset','Пройти ещё раз')+'</div><output role="status"></output></section>'}
function track(name,source='story'){if(config.analyticsEnabled)dispatchEvent(new CustomEvent(name,{detail:{scene:s.id,source}}))}
function save(){try{sessionStorage.zoya=JSON.stringify(s)}catch{}}
function go(id){if(ctx){ctx.close();ctx=null}Object.assign(s,{id,line:0,x:{}});track('scene_view');render()}
function rune(i){return '<svg width="26" height="32" viewBox="0 0 30 40" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" d="'+['M6 37V3L23 12 6 21 24 37','M15 3V37','M4 3L26 37M4 37L26 3'][i]+'"/></svg>'}
function evidence(i){let a=s.a,n=a[[4,6,8,9][i]];if(n==null)return '';return [cards[n]+' · '+cq[n]+' Игровая карта с вопросом для размышления',runes[n]+' · '+rq[n]+' Авторские вопросы по мотивам символов',tags[n[0]]+' · '+colors[n[1]]+' · Так в игре мы связываем свечу с одним намерением',wax[n]+' · Здесь можно поиграть в ассоциации. По картинке нельзя определить, что происходит в вашей жизни.'][i]}
function task(id,x,a){
let i=x.pick,has=i!=null,h='',done=has
switch(id){
case 1:h=has?note('Продолжение в следующем видео'):P('pick0','Помочь Анжеле разбогатеть');break
case 2:h=note('Просмотрено 17')+row('clip',['Деньги за ночь','Вернётся ли бывший?','Как услышать Вселенную'].map((t,j)=>(x.bits&1<<j?'✓ ':'▶ ')+t))+(x.clip!=null?note(['Часть 2 удалена','Выберите одну из 86 колод','Серёжа. Ты спишь?'][x.clip]):'');done=(x.bits&3)===3||!!(x.bits&4);break
case 3:{let g=['Соскучился','Хочет вернуться','Ему что-то надо'];h=note('02:14 · Серёжа. Ты спишь?')+row('pick',g,i)+(has?note('Наша версия — '+g[i])+note('Кеша · '+['По кому именно, он пока не уточнил','В сообщении пока только два слова','Эту версию запишем карандашом'][i]):'');break}
case 4:h='<div class="fan">'+row('pick',cards.map((c,j)=>i===j?c:'✦ '+['Левая','Средняя','Правая'][j]),i)+'</div>'+(has?note(cq[i])+note('Игровая карта с вопросом для размышления'):'')+(x.end?'<strong class="count">Император · 14</strong>':has?P('end','Подсмотреть, что делает Анжела'):'');done=x.end;break
case 5:h=note('Иннокентий. Прикладная магия. Диплом с отличием')+note('Нажми на то, что Серёжа действительно написал')+row('pick',['Ты спишь?','Хочу всё вернуть'],i)+(has?note(i?'Вот это пока написала ты':'Вот с этим уже можно работать'):'');break
case 6:h=row('pick',runes.map((r,j)=>rune(j)+r),i)+(has?note(rq[i])+note('Авторские вопросы по мотивам символов'):'');break
case 7:done=x.bits===7;h=done?note('А я сама хочу с ним разговаривать?')+note('Анжела · Вот этого я, кстати, ни разу не спрашивала'):note('Закрыть лишние вкладки')+['Срочно напиши','Жди до пятницы','Пусть первый напишет'].map((t,j)=>x.bits&1<<j?'':B('tab'+j,(a[6]==null?'👝':rune(a[6]))+t+' ×')).join('')+P('all','Закрыть все');break
case 8:done=x.lit;h=note('Выбери намерение')+row('intent',intent,x.intent)+(x.intent!=null?'<div>'+row('color',colors,x.color)+'</div>':'')+(done?note(tags[x.intent])+note('Так в игре мы связываем свечу с одним намерением'):x.color!=null?P('light','Зажечь на экране'):'');break
case 9:h=x.cool?B('rotate','Повернуть на 90°')+B('zoom',x.zoom?'Отдалить':'Приблизить')+'<div>'+row('pick',wax,i)+'</div>'+note('Здесь можно поиграть в ассоциации. По картинке нельзя определить, что происходит в вашей жизни'):P('cool','Посмотреть, как застынет воск');break
case 10:done=true;h=services.map((t,j)=>B('ev'+j,t+(evidence(j)?' ✓':' · Попробовать'))).join('')+(x.ev!=null?note(evidence(x.ev))+B('retry'+x.ev,'Попробовать ещё раз'):'');break
case 11:h=has?note('09:10 · На связи Зоя'):P('pick0','Освободить экран');break
case 12:done=x.bits===3;h=['Как было','Как я хочу'].map((t,j)=>x.bits&1<<j?note(t+' · '+['Я ждала и подстраивалась','Мы договариваемся заранее и предупреждаем, если планы меняются'][j]):B('memory'+j,t)).join('')+(done?'':B('both','Открыть обе'));break
case 13:done=true;h=row('tool',services,a.tool);break
case 14:done=x.end;h=done?note('Анжела · Доброе утро. Ты хотел о чём-то поговорить? Если хочешь встретиться, давай договоримся заранее'):x.open?row('pick',['Я тоже скучала','Ты где полгода был?!','Ты хотел о чём-то поговорить?'],i)+(has?note(['Анжела стирает. Он ведь про это ничего не сказал','Анжела сохраняет для отдельного разговора','Анжела оставляет эту строчку'][i])+P('end','Посмотреть её ответ'):''):P('open','Открыть черновики');break
case 15:return offer()+B('egg','Что снится Кеше?')
}
let d=story[id-1],r=d.reaction[x.r||0]
return h+(done?r?bubble(r,'reaction'):P('next',s.returnTo?'Вернуться к подсказкам':d.nextLabel+' →'):'')+(!done?B('skip','Пропустить задание','quiet'):'')
}
function bubble([name,t],k){return '<div class="speech" style="--tip:'+(name.startsWith('Кеша')?42:name==='Зоя'?50:69)+'%">'+B(k,'<b>'+name+'</b>'+t,'cloud')+P(k,'Дальше →')+'</div>'}
function overlay(html){modal.innerHTML=html;if(!modal.open)modal.showModal();fill()}
function fill(){let field=$('dialog[open] textarea')||$('main textarea');if(field)field.value=edited??draft()}
function showOffer(){overlay(B('close','← Вернуться в историю')+offer())}
function render(){
s.x??={};save()
let {id,line,a,x}=s,d=story[id-1],talk=d.lines[line],img=id===11&&x.pick!=null?16:id===1&&x.pick!=null?17:id
let extra=id===1&&img===1&&!talk?'<button class="mini" data-k="pick0" aria-label="Ноутбук">▰</button>':''
if(id===3)extra='<div class="sms">02:14 · Серёжа<br>Ты спишь?</div>'
if(id===14&&x.end)extra='<div class="sms">Доброе утро. Ты хотел о чём-то поговорить? Если хочешь встретиться, давай договоримся заранее</div>'
if(id===8&&x.color!=null)extra='<div class="candle" style="background:'+['#f7bc58','#803681','#63ddd0'][x.color]+'">'+(x.lit?'<i></i>':'')+'</div>'
if(id===9&&x.cool)extra='<svg class="wax" style="transform:rotate('+(x.rot||0)+'deg) scale('+(x.zoom?1.4:1)+')" viewBox="0 0 120 120"><path fill="#fff1ce" stroke-width="4" stroke="'+(['#fa6774','#60ffe7','#ffb526'][x.pick]||'none')+'" d="M57 104Q-16 54 24 24Q43 10 60 34C109 -10 130 79 57 104M35 43Q59 80 82 43Q68 96 35 43"/></svg>'
let title=id===1&&img===1?'<small>✦　02:13　·　МОСКВА</small><h1>Ведьма на<br><em>минималках</em></h1>':''
let controls=talk?bubble(talk,'line')+B('fast','Пропустить диалог','quiet'):task(id,x,a)
game.innerHTML='<header>'+B('back','← Назад')+'<label>'+id+' из 15<progress max="15" value="'+id+'"></progress></label>'+B('sound','<span aria-label="Звук">'+(s.sound?'♫ Вкл':'♫ Выкл')+'</span>')+B('offer','К Зое ↗','gold')+'</header><article class="'+([4,5,6,7,8,10,12,13,14,16].includes(img)?'wide':'')+'"><figure><picture><source media="(max-aspect-ratio: 4/5)" srcset="art/'+img+'m.webp"><img alt="" src="art/'+img+'.webp"></picture>'+extra+'<aside class="'+(title?'intro':'')+'">'+title+'<strong>'+d.title+'</strong></aside><div id="spots"></div>'+(x.egg?'<mark>Программная кастрюля. На сон</mark>':'')+'</figure></article><footer aria-live="polite">'+controls+'</footer>'
let pic=$('picture img');pic.onload=()=>{if(id<15)new Image().src=matchMedia('(max-aspect-ratio:4/5)').matches?story[id].artMobile:story[id].artDesktop};pic.onerror=()=>pic.hidden=true
spots();fill();if(id===1&&img===17||id===15&&!talk)$('aside').hidden=true
}
function spots(){
let {id,x,line}=s,m=matchMedia('(max-aspect-ratio:4/5)').matches
if($('article.wide'))m=false
let coords={
1:[[26,78,19,78]],2:[[61,51,82,19],[72,51,82,29],[84,51,82,39]],4:[[25,39,23,53],[50,39,50,53],[75,39,77,53]],5:[[95,20,76,40],[95,36,76,58]],6:[[49,24,24,47],[59,15,50,44],[70,21,76,47]],7:[[46,14,23,23],[74,22,52,34],[91,43,77,25]],8:[[29,64,25,64],[44,66,50,64],[60,64,75,64]],9:[[50,65,50,55]],10:[[49,26,30,47],[77,32,69,49],[92,20,65,28],[27,75,55,75]],11:[[50,71,51,78]],12:[[33,85,30,74],[53,85,70,74]],13:[[16,69,18,70],[40,70,39,70],[61,70,62,70],[78,70,82,70]],14:[[71,58,50,60]],15:[[40,60,33,59]]}
if(m&&id===1)return;if(id!==15&&story[id-1].lines[line])return
let key=({1:'pick0',2:'clip',4:'pick',5:'pick',6:'pick',7:'tab',8:x.intent==null?'intent':'color',9:'cool',10:'ev',11:'pick0',12:'memory',13:'tool',14:'open',15:'egg'})[id]
if(([1,11].includes(id)&&x.pick!=null)||x.cool||x.open||x.lit||x.end)return
$('#spots').innerHTML=(coords[id]||[]).map((p,i)=>{
if([7,12].includes(id)&&x.bits&1<<i)return ''
let k=key+([1,9,11,14,15].includes(id)?'':i),label=$('footer [data-k="'+k+'"]')?.textContent||'Кеша',sel=id===4&&x.pick===i
return '<button aria-label="'+label+'" class="spot '+(sel?'selected':'')+'" style="left:'+p[m?2:0]+'%;top:'+p[m?3:1]+'%" data-k="'+k+'">'+(sel?cards[i]:id===6?rune(i):'✦')+'</button>'
}).join('')
}
window.onresize=spots
function tone(){if(!s.sound||!window.AudioContext)return;try{ctx??=new AudioContext();let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=[4,6,9].includes(s.id)?210:825;g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.19);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.2)}catch{}}
function advance(){let id=s.returnTo||s.id+1;let retry=s.returnTo;s.returnTo=null;go(id);if(retry){s.line=story[9].lines.length;render()}}
document.oninput=e=>{if(e.target.tagName==='TEXTAREA')edited=e.target.value}
document.onclick=async e=>{
let el=e.target.closest('button');if(!el||e.detail>1)return
let [,k,j]=el.dataset.k.match(/^(\D+)(\d*)$/),i=+j,{x,id,a}=s,d=story[id-1]
if(k==='close')return modal.close()
if(k==='offer'){track('offer_open');return showOffer()}
if(k==='reset'){if(confirm('Начать историю заново?')){modal.close();s=fresh();edited=undefined;go(1)}return}
if(k==='theme'){a.theme=i;edited=undefined;save();if(modal.open){render();return showOffer()}return render()}
if(['question','copy','send'].includes(k)){
let area=el.closest('section').querySelector('textarea'),t=k==='question'?questions[a.theme]:area.value,out=el.closest('section').querySelector('output')
if(k==='send'&&link(t)){track('telegram_click');window.open(link(t),'_blank','noopener');return}
try{await navigator.clipboard.writeText(t);out.textContent='Скопировано';track('copy_message')}catch{out.innerHTML='Выделенный текст можно скопировать вручную<textarea readonly></textarea>';out.lastChild.value=t;out.lastChild.select()}return}
if(k==='sound'){s.sound=!s.sound;tone();save();el.textContent=s.sound?'♫ Вкл':'♫ Выкл';return}
if(k==='back'){if(s.returnTo)return advance();if(s.line>0){s.line--;return render()}return go(Math.max(1,id-1))}
if(k==='next'){track('interaction_complete');return advance()}
if(k==='skip'){track('skip');if(id===14){x.end=true;x.r=0;return render()}if(id===4){x.end=true;x.pick=undefined;delete a[4]}else return advance()}
if(k==='fast'){track('skip','dialog');s.line=d.lines.length}
if(k==='line')s.line++
if(k==='reaction')x.r=(x.r||0)+1
if(k==='pick'){x.pick=i;a[id]=i;if(id===4||id===9){x.r=0;x.end=false}}
if(k==='clip'||k==='tab'||k==='memory'){if(k==='clip'&&i===2&&!a.notified){tone();a.notified=true}x.bits|=1<<i;x[k]=i}
if(k==='both'||k==='all')x.bits=k==='both'?3:7
if(k==='intent'||k==='color'){x[k]=i;x.lit=false;delete a[8]}
if(k==='light'){x.lit=true;a[8]=[x.intent,x.color]}
if(k==='rotate')x.rot=(x.rot||0)+90
if(k==='zoom'||k==='egg')x[k]=!x[k]
if(['open','cool','end'].includes(k))x[k]=true
if(k==='ev'||k==='retry'){if(k==='retry'||!evidence(i)){s.returnTo=10;return go([4,6,8,9][i])}x.ev=i}
if(k==='tool')return overlay('<div class="demo">'+['🂠 🂠 🂠',rune(0),'🕯 Намерение','◒'][i]+'</div><h2>'+services[i]+'</h2>'+note(desc[i])+P('choose'+i,a.tool===i?'Снять выбор':'Мне интересно')+B('close','Вернуться на стол'))
if(k==='choose'){a.tool=a.tool===i?null:i;edited=undefined;modal.close()}
if(k!=='clip')tone()
if(id===15&&s.line===d.lines.length&&!shown){track('story_complete');shown=true}
render()
if(k==='end'&&id===4&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let el=$('.count'),n=0;let interval=setInterval(()=>{if(!el.isConnected||++n===14)clearInterval(interval);el.textContent=(n===14?'Император':cards[n%3])+' · '+n},24)}
if(e.detail===0)($('footer [data-k="'+el.dataset.k+'"]')||$('footer button'))?.focus({preventScroll:true})
}
track('story_start');render()

