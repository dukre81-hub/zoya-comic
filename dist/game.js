const $=s=>document.querySelector(s),fresh=()=>({v:2,id:1,line:0,a:{},sound:false,returnTo:null})
let s=fresh(),ctx,edited,shown=false
try{let o=JSON.parse(sessionStorage.zoya);if(o?.v===2)s=o}catch{}
const B=(key,label,c='')=>'<button data-k="'+key+'" class="'+c+'">'+label+'</button>',P=(k,l)=>B(k,l,'primary'),row=(k,list,sel)=>list.map((l,i)=>B(k+i,l,sel===i?'selected':'')).join(''),note=t=>'<p>'+t+'</p>'
const services=config.services,desc=[
'Разложим карты по вопросам и обсудим возможные варианты. Например, когда вы стали отдаляться? Что каждый из вас готов изменить? Как начать разговор?',
'Выберем символ и обсудим, какие ассоциации он вызывает. Что повторяется в твоей ситуации? Что важно учесть перед выбором?',
'Сформулируем одно намерение. Например, что для тебя значит вернуть уверенность в себе? Обсудим, как подобрать свечу под твой запрос.',
'Расскажу, как проходит работа с воском, как я рассматриваю фигуры и что входит в услугу. Можно сначала задать вопросы и решить, подходит ли тебе эта практика.']
const needs=['Хочу чувствовать себя любимой и нужной','Хочу перестать постоянно переживать','Хочу вернуть уверенность в себе','Хочу понять, куда двигаться дальше','Хочу наконец пожить для себя']
const themes=['Отношения','Деньги','Работа и предназначение','Моё внутреннее состояние','У меня своя история']
const questions=['Если через год в наших отношениях ничего не изменится, буду ли я счастлива?','Какое решение о деньгах я откладываю и чего опасаюсь?','Что я хотела бы попробовать, если бы мне не пришлось никому доказывать свой успех?','Когда я в последний раз чувствовала себя спокойно? Что мне тогда помогло?','Что мне уже ясно, а в чём хочется разобраться вместе с кем-то?']
const cards=['Луна','Император','Колесница'],cq=['Когда не хватает ясности, мы иногда заполняем пробелы страхами. Что ты знаешь наверняка, а что пока предполагаешь?','Пока ждёшь чужого решения, легко забыть о своих желаниях. В чём тебе сейчас нужна определённость?','Если бы решение зависело только от тебя, чего бы ты хотела?']
const runes=['Райдо · движение','Иса · пауза','Гебо · обмен'],rq=['Какой первый шаг ты давно хочешь сделать, но откладываешь?','Что произойдёт, если перестать требовать от себя немедленного решения?','Насколько равноценно то, что ты отдаёшь, и то, что получаешь взамен?']
const intent=['Любовь и отношения','Спокойствие','Уверенность в себе','Финансовое благополучие'],colors=['Мёд','Слива','Бирюза'],tags=['Я хочу отношений, в которых мне не приходится постоянно заслуживать любовь.','Я могу остановиться и услышать себя.','Я могу сказать, что мне важно, даже если со мной не согласятся.','Я хочу спокойно планировать расходы и откладывать на свои цели.']
const readings=['Что происходит между нами?','Что я не замечаю?','Какие у меня возможности?'],answers=['Когда ваше общение свелось к бытовым вопросам? Что тогда происходило в вашей жизни?','Вы столько всего пробовали изменить в себе. А что предпринимал Серёжа, чтобы сохранить близость?','Что будет, если оставить всё как есть? А если предложить мужу разделить ответственность за отношения? Какой шаг вы готовы сделать?']
function draft(){let {theme:t,tool:i,8:n}=s.a
return ['Зоя, здравствуйте! Я прочитала историю Анжелы и Кеши.',t==null?'':t===4?themes[t]+'.':'Моя тема — '+themes[t].toLowerCase()+'.',n==null?'':needs[n]+'.',i==null?'':'Мне интересны '+services[i].toLowerCase()+'.','Подскажите, как проходит индивидуальная консультация, сколько она стоит и когда можно записаться?'].filter(Boolean).join('\n')}
function offer(){let {theme:t,8:n}=s.a
return '<section>'+B('jump','Написать Зое в Telegram ↓','gold')+'<b>Зоя</b>'+(n==null?'':note('Ты выбрала «'+needs[n]+'». Давай начнём с этого.'))+note('Выбери конверт с вопросом для себя')+row('theme',themes.map(x=>'✉ '+x),t)+(t==null?'':'<div class="gift">'+(t===0?note('Иногда мы так долго пытаемся понять, что чувствует другой человек, что забываем спросить себя, как нам рядом с ним.'):'')+note(questions[t])+'— Зоя</div>'+B('question','Скопировать вопрос')+B('download','Сохранить карточку'))+
'<h2>Давай разберём твою ситуацию вместе</h2>'+note('Я Зоя. Работаю с картами Таро, рунами, программными свечами и восковыми отливками. На консультации обсудим твою историю и возможные шаги.')+note('Можно просто написать «Зоя, я запуталась. Помогите разобраться». Выбирать услугу заранее не обязательно.')+
'<label>Твой черновик для @zoyas2020<textarea aria-label="Сообщение Зое"></textarea></label>'+P('send','Зоя, я хочу разобрать свою ситуацию ↗')+note('Откроется личный чат в Telegram. Отправляешь сообщение только ты.')+B('copy','Скопировать сообщение')+'<output role="status"></output>'+note('Кеша · И напиши ей сразу. А то я знаю, чем заканчиваются эти ваши «сначала сама попробую».')+B('reset','Пройти ещё раз')+'</section>'}
function download(){
let canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350
let c=canvas.getContext('2d'),g=c.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#191328');g.addColorStop(1,'#552d64');c.fillStyle=g;c.fillRect(0,0,1080,1350);c.strokeStyle=c.fillStyle='#f7bc58';c.lineWidth=3;c.strokeRect(50,50,980,1250);c.textAlign='center';c.font='48px Georgia';c.fillText('✦   Вопрос от Зои   ✦',540,240);c.font='62px Georgia';c.fillStyle='#fff7e8';let lines=[''];for(let w of questions[s.a.theme].split(' ')){if(c.measureText(lines.at(-1)+w).width>850)lines.push('');lines[lines.length-1]+=w+' '}lines.forEach((l,i)=>c.fillText(l.trim(),540,690+(i-(lines.length-1)/2)*84));c.font='40px Georgia';c.fillStyle='#63ddd0';c.fillText('@zoyas2020',540,1160);let a=document.createElement('a');a.download='Zoya.png';a.href=canvas.toDataURL();a.click()}
function task(id,x,a){
let d=story[id-1],i=x.pick,h='',done=i!=null
if(id===15)return offer()+B('egg','Что снится Кеше?')
if(x.reacting)return bubble(d.reaction[x.r],'reaction',x.r===d.reaction.length-1?d.nextLabel:'Дальше')
switch(id){
case 2:h=note('Знакомо, когда человек рядом, а поговорить по-настоящему не с кем?')+row('pick',['Да, очень','Иногда','У меня другая история'],i)+(done?note(['Иногда больнее всего, что ты уже устала просить о внимании.','Даже один такой вечер может запомниться надолго.','У каждой своя история. Анжела решила рассказать мужу, как ей одиноко.'][i]):'');break
case 4:h=note('Открой ролики, которые нашла Анжела')+row('clip',['Что он чувствует?','Почему он отдалился?','Будущее вашей пары'].map((t,j)=>(x.bits&1<<j?'✓ ':'▶ ')+t),x.clip)+(x.clip!=null?note(['Он думает о вас, но что-то мешает ему проявиться.','Возможно, на ваши отношения влияет кто-то третий.','Вас ждёт важный разговор и перемены.'][x.clip]):'');done=x.bits===7;if(done)h+=note('Анжела · Так. Он меня любит, у него кто-то есть, но скоро всё наладится?');break
case 5:h=row('pick',cards.map((t,j)=>j===i?t:'✦ '+['Левая','Средняя','Правая'][j]),i)+(done?note(cq[i])+note('Игровая интерпретация для размышления'):'');break
case 6:h=note('Бывало, что ты задавала один вопрос разным людям, пока не услышала желанный ответ?')+row('pick',['Ой, это про меня','Особенно в отношениях','Я боюсь узнать ответ'],i);break
case 7:h=row('pick',runes.map((r,j)=>rune(j)+r),i)+(done?note(rq[i]):'');break
case 8:h=note('А чего тебе самой сейчас больше всего не хватает?')+row('pick',needs,i)+(done?note('К этому ответу мы вернёмся в финале.'):'');break
case 9:done=x.lit;h=note('Чему посвятим твою виртуальную свечу?')+row('intent',intent,x.intent)+(x.intent!=null?'<div>'+row('color',colors,x.color)+'</div>':'')+(done?note(tags[x.intent]):x.color!=null?P('light','Зажечь свечу'):'');break
case 10:h=x.cool?B('rotate','Повернуть на 90°')+B('zoom',x.zoom?'Отдалить':'Приблизить')+note('А что видишь ты?')+row('pick',['Сердце','Пельмень','Ухо','Что-то своё'],i):P('cool','Рассмотреть воск');break
case 11:h=done?'':P('pick0','Освободить экран');break
case 12:h=row('clip',readings.map((r,j)=>(x.bits&1<<j?'✓ ':'✦ ')+r),x.clip)+(x.clip!=null?note('Зоя · '+answers[x.clip]):'');done=x.bits===7;break
case 13:h=row('tool',services,a.tool)+note('Можно написать своими словами, даже если пока не знаешь, что выбрать.');done=true;break
default:done=true}
return h+(done?P(d.reaction.length?'react':'next',d.reaction.length?({4:'Что сказала Анжела?',5:'Подсмотреть её расклад',7:'А что выпало Анжеле?',11:'Начать разговор',12:'Что поняла Анжела?'}[id]||'Продолжить →'):d.nextLabel+' →'):B('skip','Пропустить задание','quiet'))
}
function link(t){let u=(config.telegramUsername||'').replace(/^@/,'');return /^[a-z0-9_]+$/i.test(u)?'https://t.me/'+u+'?text='+encodeURIComponent(t):''}
function track(name,source='story'){if(config.analyticsEnabled)dispatchEvent(new CustomEvent(name,{detail:{scene:s.id,source}}))}
function save(){try{sessionStorage.zoya=JSON.stringify(s)}catch{}}
function go(id){if(ctx){ctx.close();ctx=null}Object.assign(s,{id,line:0,x:{}});track('scene_view');render()}
function rune(i){return '<svg width="26" height="32" viewBox="0 0 30 40" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" d="'+['M6 37V3L23 12 6 21 24 37','M15 3V37','M4 3L26 37M4 37L26 3'][i]+'"/></svg>'}
function bubble([name,t],k,label='Дальше'){return '<div class="speech" style="--tip:'+(name.startsWith('Кеша')?42:name==='Зоя'?50:69)+'%">'+B(k,'<b>'+name+'</b>'+t,'cloud')+P(k,label+' →')+'</div>'}
function overlay(html){modal.innerHTML=html;if(!modal.open)modal.showModal();fill()}
function fill(){let field=$('dialog[open] textarea')||$('main textarea');if(field)field.value=edited??draft()}
function showOffer(){overlay(B('close','← Вернуться в историю')+offer());modal.scrollTop=0}
function render(){
s.x??={};save()
let {id,line,a,x}=s,d=story[id-1],talk=d.lines[line],img=id===11&&(x.pick!=null||x.reacting)?16:d.img, mobile=[1,2,9,11,15,17].includes(img)
let extra=''
if(id===9&&x.color!=null)extra='<div class="candle" style="background:'+['#f7bc58','#803681','#63ddd0'][x.color]+'">'+(x.lit?'<i></i>':'')+'</div>'
if(id===10&&x.cool)extra='<svg class="wax" style="transform:rotate('+(x.rot||0)+'deg) scale('+(x.zoom?1.4:1)+')" viewBox="0 0 120 120"><path fill="#fff1ce" stroke-width="4" stroke="'+(['#fa6774','#60ffe7','#ffb526'][x.pick]||'none')+'" d="M57 104Q-16 54 24 24Q43 10 60 34C109 -10 130 79 57 104M35 43Q59 80 82 43Q68 96 35 43"/></svg>'
let title=id===1&&img===1?'<small>✦　02:13　·　МОСКВА</small><h1>Ведьма на<br><em>минималках</em></h1>':''
let controls=talk?bubble(talk,'line',s.line===d.lines.length-1&&[1,3,14].includes(id)?d.nextLabel:'Дальше')+B('fast','Пропустить диалог','quiet'):task(id,x,a)
game.innerHTML='<header>'+B('back','← Назад')+'<label>'+id+' из 15<progress max="15" value="'+id+'"></progress></label>'+B('sound','<span aria-label="Звук">'+(s.sound?'♫ Вкл':'♫ Выкл')+'</span>')+B('offer','К Зое ↗','gold')+'</header><article class="'+(!mobile?'wide':'')+'"><figure><picture><source media="(max-aspect-ratio: 4/5)" srcset="art/'+img+(mobile?'m':'')+'.webp"><img alt="" src="art/'+img+'.webp"></picture>'+extra+'<aside class="'+(title?'intro':'')+'">'+title+'<strong>'+d.title+'</strong></aside><div id="spots"></div>'+(x.egg?'<mark>Программная кастрюля. На сон</mark>':'')+'</figure></article><footer aria-live="polite">'+controls+'</footer>'
let pic=$('picture img');pic.onload=()=>{if(id<15)new Image().src='art/'+story[id].img+'.webp'};pic.onerror=()=>pic.hidden=true
spots();fill();if(id===15&&!talk)$('aside').hidden=true
}
function spots(){
let {id,x,line}=s,m=matchMedia('(max-aspect-ratio:4/5)').matches
if($('article.wide'))m=false
if(x.reacting)return
let coords={
1:[[26,78,19,78]],2:[[61,51,82,19],[72,51,82,29],[84,51,82,39]],4:[[25,39,23,53],[50,39,50,53],[75,39,77,53]],5:[[95,20,76,40],[95,36,76,58]],6:[[49,24,24,47],[59,15,50,44],[70,21,76,47]],7:[[46,14,23,23],[74,22,52,34],[91,43,77,25]],8:[[29,64,25,64],[44,66,50,64],[60,64,75,64]],9:[[50,65,50,55]],10:[[49,26,30,47],[77,32,69,49],[92,20,65,28],[27,75,55,75]],11:[[50,71,51,78]],12:[[33,85,30,74],[53,85,70,74]],13:[[16,69,18,70],[40,70,39,70],[61,70,62,70],[78,70,82,70]],14:[[71,58,50,60]],15:[[40,60,33,59]]}
if(m&&id===1)return;coords={4:coords[2],5:coords[4],7:coords[6],10:coords[9],11:coords[11],13:coords[13],15:coords[15]}
if(id!==15&&story[id-1].lines[line])return
let key=({4:'clip',5:'pick',7:'pick',10:'cool',11:'pick0',13:'tool',15:'egg'})[id]
if(([1,11].includes(id)&&x.pick!=null)||x.cool||x.open||x.lit||x.end)return
$('#spots').innerHTML=(coords[id]||[]).map((p,i)=>{
if([7,12].includes(id)&&x.bits&1<<i)return ''
let k=key+([10,11,15].includes(id)?'':i),label=$('footer [data-k="'+k+'"]')?.textContent||'Кеша',sel=id===5&&x.pick===i
return '<button aria-label="'+label+'" class="spot '+(sel?'selected':'')+'" style="left:'+p[m?2:0]+'%;top:'+p[m?3:1]+'%" data-k="'+k+'">'+(sel?cards[i]:id===7?rune(i):'✦')+'</button>'
}).join('')
}
window.onresize=spots
function tone(){if(!s.sound||!window.AudioContext)return;try{ctx??=new AudioContext();let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=[4,6,9].includes(s.id)?210:825;g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.19);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.2)}catch{}}
function advance(){go(s.id+1)}
document.oninput=e=>{if(e.target.tagName==='TEXTAREA')edited=e.target.value}
document.onclick=async e=>{
let el=e.target.closest('button');if(!el||e.detail>1)return
let [,k,j]=el.dataset.k.match(/^(\D+)(\d*)$/),i=+j,{x,id,a}=s,d=story[id-1]
if(k==='jump'){el.closest('section').querySelector('textarea').scrollIntoView({block:'center'});return}if(k==='download')return download()
if(k==='close')return modal.close()
if(k==='offer'){track('offer_open');return showOffer()}
if(k==='reset'){if(confirm('Начать историю заново?')){modal.close();shown=false;s=fresh();edited=undefined;go(1)}return}
if(k==='theme'){if(edited!=null&&!confirm('Обновить черновик по выбранной теме? Ваши правки в нём заменятся.'))return;a.theme=i;edited=undefined;save();render();if(modal.open)showOffer();$('dialog[open] .gift,main .gift')?.scrollIntoView({block:'nearest'});return}
if(['question','copy','send'].includes(k)){
let area=el.closest('section').querySelector('textarea'),t=k==='question'?questions[a.theme]:area.value,out=el.closest('section').querySelector('output')
if(k==='send'&&link(t)){track('telegram_click');window.open(link(t),'_blank','noopener');return}
try{await navigator.clipboard.writeText(t);out.textContent='Скопировано';track('copy_message')}catch{out.innerHTML='Выделенный текст можно скопировать вручную<textarea readonly></textarea>';out.lastChild.value=t;out.lastChild.select()}return}
if(k==='sound'){s.sound=!s.sound;tone();save();el.textContent=s.sound?'♫ Вкл':'♫ Выкл';return}
if(k==='back'){if(x.reacting){if(x.r)x.r--;else x.reacting=false;return render()}if(s.line>0){s.line--;return render()}return go(Math.max(1,id-1))}
if(k==='line'&&s.line===d.lines.length-1&&[1,3,14].includes(id))return advance()
if(k==='next'){track('interaction_complete');return advance()}
if(k==='skip'||k==='react'){
if(k==='skip')track('skip')
if(!d.reaction.length)return advance()
x.reacting=true;x.r=0
}
if(k==='fast'){track('skip','dialog');s.line=d.lines.length}
if(k==='line')s.line++
if(k==='reaction'){if(++x.r>=d.reaction.length)return advance()}
if(k==='pick'&&id===11){x.reacting=true;x.r=0}
if(k==='pick'){x.pick=i;a[id]=i;if(id===8)edited=undefined}
if(k==='clip'){x.bits|=1<<i;x.clip=i}
if(k==='intent'||k==='color'){x[k]=i;x.lit=false}
if(k==='light'){x.lit=true;a[9]=[x.intent,x.color]}
if(k==='rotate')x.rot=(x.rot||0)+90
if(k==='zoom'||k==='egg'||k==='cool')x[k]=!x[k]
if(k==='tool')return overlay('<div class="demo">'+['🂠 🂠 🂠',rune(0),'🕯 Намерение','◒'][i]+'</div><h2>'+services[i]+'</h2>'+note(desc[i])+P('choose'+i,a.tool===i?'Снять выбор':'Мне интересно')+B('close','Вернуться на стол'))
if(k==='choose'){a.tool=a.tool===i?null:i;edited=undefined;modal.close()}
if(k!=='clip')tone()
if(id===15&&s.line===d.lines.length&&!shown){track('story_complete');shown=true}
render()
if(e.detail===0)($('footer [data-k="'+el.dataset.k+'"]')||$('footer button'))?.focus({preventScroll:true})
}
track('story_start');render()
