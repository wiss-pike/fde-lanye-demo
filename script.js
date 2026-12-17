const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

const data = [
 [1,'大床房','Double Room','🛏️','想把周末留给两个人？先看看大床房。','双人出游','慢周末'],
 [1,'双床房','Twin Room','🛌','和朋友结伴来山里，想分床休息可以选这间。','朋友同行','分床休息'],
 [1,'套房','Suite','🛋️','带家人出游？可以先向酒店确认套房的入住人数。','家庭出游','同行计划'],
 [2,'露天风吕汤泉','Open-air Bath','♨️','在山谷里泡一池露天汤泉。入场前，先向管家确认当日场次及房费是否含汤泉。','露天泡汤','山谷'],
 [2,'SPA 与冥想','Spa & Meditation','🌿','想静一静，可以去瑜伽冥想空间，或为自己留一点做 SPA 的时间。','瑜伽','冥想'],
 [3,'庭院与茶室','Garden & Tea','🍵','在庭院散步，找个喜欢的角度拍照。走累了，再去茶室坐坐。','庭院散步','喝茶'],
 [3,'咖啡与烘焙','Coffee & Bakery','☕','留一个下午给咖啡和烘焙，和老朋友慢慢聊聊近况。','咖啡厅','烘焙'],
 [3,'从早餐到小酌','Dining & Bar','🍱','早起尝尝不同食堂的定食早餐。晚些时候，可以去日式餐厅或酒吧。','日式餐厅','酒吧'],
 [3,'提灯夜游','Lantern Walk','🏮','入夜后提灯走走，和同行的人聊聊天，给这一天留点散步的时间。','夜游','散步'],
 [3,'亲子时光','Family Time','🧸','把时间交给小朋友，一起逛亲子中心，再到儿童乐园玩一会儿。','亲子中心','儿童乐园'],
 [3,'运动与欢唱','Sports & Karaoke','🏓','想运动就去健身房，或者约朋友打乒乓球。想唱歌就去 KTV。','健身房','KTV'],
 [3,'日出云海','Sunrise','🌄','想看日出云海，记得提前向酒店确认观景地点和出发时间。能否遇见云海要看天气。' ,'清晨','观景'],
 [2,'健身房','Fitness','🏋️','住店时也能保持运动习惯。携程列为免费设施，开放安排以酒店确认为准。','室内','健身'],
 [3,'折纸体验','Origami','🕊️','想和孩子一起动手做点东西，可以向管家询问当天的折纸体验和报名方式。','手作','亲子'],
 [3,'溪谷散步','Valley Walk','🌿','抵达后先问问庭院哪些地方可以通行。沿木桥慢慢走一圈，再回茶室坐坐。','庭院','散步']
];
const reveal = new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){target.classList.add('seen');reveal.unobserve(target)}
}),{rootMargin:'60px'});
// 每张图独立注明来源场景，园区风景不作为某一房型的窗景。
const rooms = [
  [['double','大床房'],['double-window','大床房 · 窗边']],
  [['twin','双床房'],['twin-shower','双床房 · 卫浴'],['twin-door','双床房 · 露台门边'],['twin-detail','双床房 · 床边'],['twin-bath','双床房 · 洗漱区']],
  [['suite','套房'],['suite-tea','套房 · 茶席'],['suite-bath','套房 · 卫浴'],['suite-entry','套房 · 玄关'],['suite-bed','套房 · 卧室'],['suite-table','套房 · 餐桌']]
];
const landscape = [
  ['lounge','澜也酒店 · 休息厅'],['creek','雾灵山园区 · 溪谷'],['garden','雾灵山园区 · 林间小径'],
  ['terrace','雾灵山园区 · 林间露台'],['books','雾灵山园区 · 书墙'],['stream','雾灵山园区 · 溪流'],['bridge','雾灵山园区 · 栈桥']
];
const extras = [['xiaoye','小夜洋食屋'],['qingshan','青山萤火'],['wantaoguo','万焘锅'],['shiwei','拾味山谷'],['spa','SPA'],['gym','健身房'],['coffee','咖啡厅'],['kids','儿童乐园']];
const gallery = [...landscape,...rooms.flat(),...extras];
const featured = [0,1,7,9,14,2];
const photoPath=name=>'photos/'+name+'.webp';
const viewer=$('#viewer');
let album=gallery, current=0, heroIndex=0;
function roomPhoto(i){
  const [path,title]=rooms[i][0];
  return '<button class="photo" data-room="'+i+'" aria-label="查看'+title+'相册"><img loading="lazy" src="'+photoPath(path)+'" alt="'+title+'"><span>'+rooms[i].length+' 张实拍 ↗</span></button>';
}
function showHero(step=0){
  heroIndex=(heroIndex+step+featured.length)%featured.length;
  const [path,label]=gallery[featured[heroIndex]];
  const img=$('#showPhoto img');
  img.src=photoPath(path);
  img.alt=label;
  $('#slide').textContent=label.replace('澜也酒店 · ','').replace('雾灵山园区 · ','园区·')+'  '+(heroIndex+1)+' / '+featured.length;
}
function showSlide(step=0){
  current=(current+step+album.length)%album.length;
  const [path,label]=album[current];
  $('#viewer img').src=photoPath(path);
  $('#viewer img').alt=label;
  $('#caption').textContent=label+'　'+(current+1)+' / '+album.length;
}
function openAlbum(list,index=0){
  album=list;
  current=index;
  showSlide();
  viewer.showModal();
}
$('#album').onclick=$('#showPhoto').onclick=()=>openAlbum(gallery,featured[heroIndex]);
for(const [selector,move] of [['figure',showHero],['#viewer',showSlide]]){
  const container=$(selector);
  const [prev,next]=container.querySelectorAll('.arrows button');
  prev.onclick=()=>move(-1);
  next.onclick=()=>move(1);
  container.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      move(e.key==='ArrowLeft'?-1:1);
    }
  };
  let start;
  const photo=container.querySelector('img');
  photo.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
  photo.addEventListener('touchend',e=>{
    if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX;
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)){
      if(e.cancelable)e.preventDefault();
      move(dx<0?1:-1);
    }
    start=null;
  },{passive:false});
}
showHero();
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  });
});


const photos={4:'spa',6:'coffee',9:'kids',12:'gym',14:'creek'};
function cover(id,icon){
  const photo=photos[id];
  if(!photo)return '<i>'+icon+'</i>';
  const idx=gallery.findIndex(row=>row[0]===photo);
  return '<button class="photo" data-picture="'+idx+'"><img loading="lazy" src="'+photoPath(photo)+'" alt="'+gallery[idx][1]+'"><span>查看大图 ↗</span></button>';
}
const markup=data.map(([type,title,en,icon,copy,...tags],i)=>
  '<article id="item'+i+'">'+(type===1?roomPhoto(i):cover(i,icon))+'<h3>'+title+'</h3><small>'+en+'</small><p>'+copy+
  (type===1?'价格以在线预订系统为准。':'')+'</p><div>'+tags.map(tag=>'<span>'+tag+'</span>').join('')+
  '</div><button class="save" data-save="'+i+'" aria-pressed="false"></button><a class="pill" href="#contact" data-index="'+i+'">'+(type===1?'咨询此房型':'想体验这个')+'</a></article>');
const groups={rooms:[0,1,2],dining:[6,7,5],wellness:[3,4,12],activities:[8,9,10,11,13,14]};
for(const [id,indices] of Object.entries(groups)){
  $('#'+id+' .grid').innerHTML=indices.map(i=>markup[i]).join('');
}
all('[data-picture]').forEach(btn=>btn.onclick=()=>openAlbum(gallery,+btn.dataset.picture));
all('#restaurants article').forEach((card,i)=>{
  const picture=card.querySelector('img');
  const btn=document.createElement('button');
  btn.className='mealPhoto';
  picture.replaceWith(btn);
  btn.append(picture);
  btn.onclick=()=>openAlbum(extras.slice(0,4),i);
  const ask=document.createElement('a');
  ask.className='pill';
  ask.href='#contact';
  ask.textContent='咨询这家餐厅';
  ask.onclick=()=>prefill('我想咨询'+extras[i][1]+'的营业时间与订位方式。');
  card.append(ask);
});
const meals=all('#mealFilter button');
meals.forEach((btn,i)=>btn.onclick=()=>{
  meals.forEach(item=>item.setAttribute('aria-pressed',item===btn));
  all('#restaurants article').forEach(card=>{
    card.hidden=i!==0 && ![...card.querySelectorAll('.hours')].some(el=>el.textContent.includes(btn.textContent));
  });
});
all('article').forEach(el=>reveal.observe(el));
const filters=all('.filters button');
filters.forEach((btn,index)=>btn.onclick=()=>{
  filters.forEach(item=>item.setAttribute('aria-pressed',item===btn));
  for(const [id,indices] of Object.entries(groups)){
    $('#'+id).hidden=!!index && data[indices[0]][0]!==index;
  }
});
const links=all('#nav a');
function revealTarget(hash){
  const section=links.find(a=>a.hash===hash);
  if(section && $(hash).hidden)filters[0].click();
}
links.forEach(a=>a.addEventListener('click',()=>revealTarget(a.hash)));
window.addEventListener('hashchange',()=>{
  if(links.some(a=>a.hash===location.hash)&&$(location.hash).hidden){
    revealTarget(location.hash);
    $(location.hash).scrollIntoView();
  }
});
function highlight(){
  const active=links.filter(a=>!$(a.hash).hidden && $(a.hash).getBoundingClientRect().top<=110).pop();
  links.forEach(a=>{
    if(a===active && $('#faq').getBoundingClientRect().top>110)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',highlight,{passive:true});
highlight();

function toggle(open){
  $('#menu').setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('click',event=>{if(!event.target.closest('#menu')) toggle(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape')toggle(false)});

const fields=all('[required]'), message=$('form textarea'), statusBox=$('output');
function error(field,text){
  field.setAttribute('aria-invalid',!!text);
  field.nextElementSibling.textContent=text;
}
let previous='';
function prefill(prefix){
  const extra=previous && message.value.startsWith(previous)?message.value.slice(previous.length):message.value;
  previous=prefix;
  message.value=previous+extra;
  statusBox.textContent='';
  error(message,'');
}
all('[data-index]').forEach(link=>link.onclick=()=>{
  const [type,title]=data[link.dataset.index];
  prefill((type===1?'我想咨询':'我想体验')+title+'。');
});
$('form').oninput=({target})=>{
  statusBox.textContent='';
  if(target.required)error(target,'');
};
$('form').onsubmit=event=>{
  event.preventDefault();
  statusBox.textContent='';
  fields.forEach((field,i)=>{
    const invalid=!field.value.trim() || (i===1 && !/^\d{11}$/.test(field.value));
    error(field,invalid?['请填写姓名','请输入 11 位纯数字手机号','请填写咨询需求'][i]:'');
  });
  const first=$('[aria-invalid="true"]');
  if(first){first.focus();return}
  event.target.reset();
  previous='';
  statusBox.textContent='咨询已提交（前端模拟），酒店将与您确认';
};

all('[data-room]').forEach(btn=>btn.onclick=()=>openAlbum(rooms[btn.dataset.room]));
all('[data-go]').forEach(btn=>btn.onclick=()=>{
  filters[0].click();
  const target=$('#item'+btn.dataset.go);
  target.scrollIntoView({block:'center'});
  target.querySelector('.save').focus({preventScroll:true});
});

// 行程只存日期、房型和体验编号。
const planner=$('#planner'), arrive=$('#arrive'), leave=$('#leave'), room=$('#room');
const key='lanye-plan-v2', day=86400000;
const today=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const nextDay=date=>new Date(Date.parse(date)+day).toISOString().slice(0,10);
const titles=ids=>ids.map(id=>data[id][1]).join('、');
const defaults=()=>({start:'',end:'',room:'',items:[]});
let plan=defaults(), backup, timer;
function notify(text){
  clearTimeout(timer);
  const notice=$('#notice');
  (document.querySelector('dialog[open]')||document.body).append(notice);
  notice.textContent=text;
  timer=setTimeout(()=>notice.textContent='',2500);
}
function restore(saved){
  arrive.value=saved?.start||'';
  leave.value=saved?.end||'';
  room.value=saved?.room||'';
  const items=Array.isArray(saved?.items)?saved.items.filter(i=>Number.isInteger(i)&&i>=3&&i<data.length):[];
  plan={start:arrive.value,end:leave.value,room:room.value,items:[...new Set(items)]};
}
function storageWarning(){
  $('#storage').textContent='浏览器禁止本地保存，关闭页面后行程会丢失。预订时需重新选择日期和房型。';
}
try{restore(JSON.parse(localStorage.getItem(key)))}catch{storageWarning()}
function validDates(){
  return plan.start.length===10 && plan.end.length===10 && arrive.validity.valid && leave.validity.valid && plan.start>=today() && plan.end>plan.start;
}
function nights(){
  return (Date.parse(plan.end)-Date.parse(plan.start))/day;
}
function render(){
  arrive.min=today();
  leave.min=nextDay(plan.start>=today() && plan.start.length===10?plan.start:today());
  const dates=validDates();
  $('#nights').textContent=dates?'共 '+nights()+' 晚':
    plan.start && plan.start<today()?'入住日期不能早于今天':
    plan.start && plan.end?'离店日期须晚于入住日期':'选择入住和离店日期后可导出日历';
  $('#calendar').disabled=!dates;
  all('[data-save]').forEach(btn=>{
    const id=Number(btn.dataset.save);
    const active=id<3?plan.room===data[id][1]:plan.items.includes(id);
    btn.setAttribute('aria-pressed',active);
    btn.textContent=active?'✓ 已加入行程':id<3?'＋ 选此房型':'＋ 加入行程';
  });
  const total=plan.items.length+Number(!!plan.room);
  $('#count').textContent=total?' · '+total:'';
  all('#choices button').forEach((btn,i)=>btn.setAttribute('aria-pressed',plan.items.includes(i+3)));
  try{localStorage.setItem(key,JSON.stringify(plan))}catch{storageWarning()}
}
function changeItem(i){
  if(i<3){
    room.value=plan.room=plan.room===data[i][1]?'':data[i][1];
  }else{
    plan.items=plan.items.includes(i)?plan.items.filter(id=>id!==i):[...plan.items,i];
  }
  render();
}
$('#choices').innerHTML=data.slice(3).map(row=>'<button>'+row[1]+'</button>').join('');
all('#choices button').forEach((btn,i)=>btn.onclick=()=>changeItem(i+3));
all('[data-save]').forEach(btn=>btn.onclick=()=>{
  const i=Number(btn.dataset.save);
  changeItem(i);
  notify(data[i][1]+(btn.getAttribute('aria-pressed')==='true'?'已加入行程':'已移出行程'));
});
function openPlan(){
  render();
  planner.showModal();
  planner.scrollTop=0;
}
$('#trip').onclick=openPlan;
const ideas=[[5,3,8],[10,7],[7,9,5]];
all('#ideas article').forEach((el,i)=>{
  const btn=document.createElement('button');
  btn.className='pill';
  btn.textContent='加入我的行程';
  btn.onclick=()=>{
    plan.items=[...new Set([...plan.items,...ideas[i]])];
    openPlan();
  };
  el.append(btn);
});
arrive.max='9999-12-30';
leave.max='9999-12-31';
arrive.onchange=leave.onchange=room.onchange=()=>{
  plan.start=arrive.value;
  plan.end=leave.value;
  plan.room=room.value;
  render();
};
$('#clear').onclick=()=>{
  backup=plan;
  restore(defaults());
  render();
  $('#undo').hidden=false;
};
$('#undo').onclick=()=>{
  restore(backup);
  render();
  $('#undo').hidden=true;
};
render();

const hotel='阿那亚澜也酒店', address=$('#address').textContent;
function summary(){
  return [validDates()?plan.start+' 至 '+plan.end+'（'+nights()+' 晚）':'',
    plan.room?'意向房型为'+plan.room:'',plan.items.length?'想体验'+titles(plan.items):''].filter(Boolean).join('，');
}
function checkPlan(){
  if((plan.start||plan.end)&&!validDates()){
    notify('请检查入住和离店日期');
    return false;
  }
  if(!summary()){
    notify('请先选择日期、房型或体验');
    return false;
  }
  return true;
}
$('#ask').onclick=e=>{
  if(!checkPlan()){e.preventDefault();return}
  prefill('我想咨询以下行程。'+summary()+'。');
  planner.close();
};
async function copy(text,success){
  try{
    await navigator.clipboard.writeText(text);
    notify(success);
  }catch{
    const field=$('#manual textarea');
    field.value=text;
    $('#manual').showModal();
    field.focus();
    field.select();
  }
}
$('#copyAddress').onclick=()=>copy(address,'酒店地址已复制');
$('#copyInquiry').onclick=()=>{
  if(!message.value.trim()){error(message,'请填写咨询需求');message.focus();return}
  copy(message.value.trim(),'需求已复制，未附带姓名和手机号');
};
$('#copyPlan').onclick=()=>{
  if(checkPlan())copy([hotel+' · 出行计划（未预订）',summary(),address,'订房电话 +8620-86009099','其他咨询 +86-314-5659999',$('.actions a').href].join('\n'),'已复制，可发给同行人');
};

// RFC 5545 的全天事件以离店当天为排他结束日期，按 UTF-8 字节折行。
function fold(line){
  let result='',len=0;
  const encoder=new TextEncoder();
  for(const ch of line){
    const bytes=encoder.encode(ch).length;
    if(len+bytes>75){result+='\r\n ';len=1}
    result+=ch;
    len+=bytes;
  }
  return result;
}
$('#calendar').onclick=()=>{
  if(!validDates()){render();return}
  const date=s=>s.replaceAll('-','');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//FDE//Lanye Weekend//ZH','BEGIN:VEVENT',
    'UID:'+date(plan.start)+'-'+date(plan.end)+'@fde-lanye-demo.github.io',
    'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',
    'DTSTART;VALUE=DATE:'+date(plan.start),'DTEND;VALUE=DATE:'+date(plan.end),
    'SUMMARY:'+hotel+' · 住宿计划（未预订）','LOCATION:'+address,
    'DESCRIPTION:'+summary()+'。订房 +8620-86009099，前台 +86-314-5659999',
    'URL:'+$('.actions a').href,'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR',''];
  const url=URL.createObjectURL(new Blob([lines.map(fold).join('\r\n')],{type:'text/calendar;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;
  a.download='澜也酒店-住宿计划.ics';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
};



// 离线地图以 OpenStreetMap 中的澜也酒店地点为原点。
$('#copyRoute').onclick=()=>copy(address,'酒店地址已复制');
const mapBox=$('#map'), atlas=$('#atlas'), zoomControls=all('.zoom button');
const initialZoom=()=>mapBox.clientWidth>=800?0:1;
let level=initialZoom(), dx=0, dy=0, drag;
function paintMap(){
  const w=mapBox.clientWidth, h=mapBox.clientHeight;
  const size=Math.max(w*1.18,h*1.8)*Math.pow(1.65,level);
  const limitX=(size-w)/2, limitY=(size*7400/12000-h)/2;
  dx=Math.max(-limitX,Math.min(limitX,dx));
  dy=Math.max(-limitY,Math.min(limitY,dy));
  atlas.style.width=size+'px';
  atlas.style.transform='translate(-50%,-50%) translate('+dx+'px,'+dy+'px)';
  atlas.classList.toggle('detail',size>4400);
  atlas.classList.toggle('wide',size<1900);
  zoomControls[0].disabled=level===4;
  zoomControls[1].disabled=level===0;
}
function zoomBy(delta){
  const old=level;
  level=Math.min(4,Math.max(0,level+delta));
  dx*=Math.pow(1.65,level-old);
  dy*=Math.pow(1.65,level-old);
  paintMap();
}
zoomControls[0].onclick=()=>zoomBy(1);
zoomControls[1].onclick=()=>zoomBy(-1);
zoomControls[2].onclick=()=>{level=initialZoom();dx=dy=0;paintMap()};
mapBox.onkeydown=e=>{
  const change={ArrowLeft:[55,0],ArrowRight:[-55,0],ArrowDown:[0,-55],ArrowUp:[0,55]}[e.key];
  if(!change)return;
  e.preventDefault();
  dx+=change[0];dy+=change[1];paintMap();
};
mapBox.onpointerdown=e=>{
  if(e.target.closest('a,button')||!e.isPrimary)return;
  mapBox.setPointerCapture(e.pointerId);
  drag={x:e.clientX-dx,y:e.clientY-dy};
};
mapBox.onpointermove=e=>{
  if(!drag||!mapBox.hasPointerCapture(e.pointerId))return;
  dx=e.clientX-drag.x;dy=e.clientY-drag.y;paintMap();
};
mapBox.onlostpointercapture=()=>{drag=null};
window.addEventListener('resize',paintMap);
paintMap();


