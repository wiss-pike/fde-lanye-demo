const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

const data = [
 [1,'大床房','Double Room','🛏️','想把周末留给两个人？先看看大床房。','双人出游','慢周末'],
 [1,'双床房','Twin Room','🛌','和朋友结伴来山里，想分床休息可以选这间。','朋友同行','分床休息'],
 [1,'套房','Suite','🛋️','带家人一起出游，点开相册看看套房的茶席和卧室。','家庭出游','同行计划'],
 [2,'露天风吕汤泉','Open-air Bath','♨️','在雾灵山下泡一池露天风吕，泡完去茶室坐坐，给自己留一个慢下午。','露天泡汤','山谷'],
 [2,'SPA 与冥想','Spa & Meditation','🌿','想静一静，可以去瑜伽冥想空间，或为自己留一点做 SPA 的时间。','瑜伽','冥想'],
 [3,'庭院与茶室','Garden & Tea','🍵','在庭院散步，找个喜欢的角度拍照。走累了，再去茶室坐坐。','庭院散步','喝茶'],
 [3,'咖啡与烘焙','Coffee & Bakery','☕','留一个下午给咖啡和烘焙，和老朋友慢慢聊聊近况。','咖啡厅','烘焙'],
 [3,'从早餐到小酌','Dining & Bar','🍱','早起尝尝不同食堂的定食早餐。晚些时候，可以去日式餐厅或酒吧。','日式餐厅','酒吧'],
 [3,'提灯夜游','Lantern Walk','🏮','入夜后提灯走走，和同行的人聊聊天，给这一天留点散步的时间。','夜游','散步'],
 [3,'亲子时光','Family Time','🧸','把时间交给小朋友，一起逛亲子中心，再到儿童乐园玩一会儿。','亲子中心','儿童乐园'],
 [3,'运动与欢唱','Sports & Karaoke','🏓','想运动就去健身房，或者约朋友打乒乓球。想唱歌就去 KTV。','健身房','KTV'],
 [3,'日出云海','Sunrise','🌄','清晨登上山顶，等第一束阳光照进溪谷。天气合适时，还能看到云海。' ,'清晨','观景'],
 [2,'健身房','Fitness','🏋️','想保持运动习惯，可以到室内健身房锻炼，再去庭院走一走。','室内','健身'],
 [3,'折纸体验','Origami','🕊️','和孩子一起折纸，从挑一张喜欢的纸开始，一步步折出形状。','手作','亲子'],
 [3,'溪谷散步','Valley Walk','🌿','沿木桥慢慢走一圈，再回茶室坐坐。','庭院','散步']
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


const photos={3:'stream',4:'spa',6:'coffee',9:'kids',12:'gym',14:'creek'};
function cover(id,icon){
  const photo=photos[id];
  if(!photo)return '<i>'+icon+'</i>';
  const idx=gallery.findIndex(row=>row[0]===photo);
  return '<button class="photo" data-picture="'+idx+'"><img loading="lazy" src="'+photoPath(photo)+'" alt="'+gallery[idx][1]+'"><span>'+(id===3?'园区溪流 · ':'')+'查看大图 ↗</span></button>';
}
const markup=data.map(([type,title,en,icon,copy,...tags],i)=>
  '<article id="item'+i+'">'+(type===1?roomPhoto(i):cover(i,icon))+'<h3>'+title+'</h3><small>'+en+'</small><p>'+copy+
  '</p><div>'+tags.map(tag=>'<span>'+tag+'</span>').join('')+
  '</div>'+(i===0?'<div class="saveHint">加入行程只是收藏意向，不等于订房</div>':'')+
  '<button class="save" data-save="'+i+'" aria-pressed="false"></button><a class="pill" href="#contact" data-index="'+i+'">'+(type===1?'咨询此房型':'想体验这个')+'</a></article>');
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
function showNearby(){
  if($('#activities').hidden)filters[0].click();
}
all('a[href="#nearby"]').forEach(a=>a.addEventListener('click',showNearby));
window.addEventListener('hashchange',()=>{
  if(location.hash==='#nearby' && $('#activities').hidden){
    showNearby();
    $('#nearby').scrollIntoView();
  }
});
function highlight(){
  const active=links.filter(a=>!a.closest('[hidden]')&&!$(a.hash).closest('[hidden]')&&
    (!a.classList.contains('mobileOnly')||innerWidth<980)&&$(a.hash).getBoundingClientRect().top<=110).pop();
  links.forEach(a=>{
    if(a===active && (innerWidth<980||$('#faq').getBoundingClientRect().top>110))a.setAttribute('aria-current','location');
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

// 保持旧版 0–14 的行程编号不变。14 是已有的溪谷散步，新增目的地只追加。
const outings=[
  {
    id:14,name:'澜也酒店与溪谷',region:'酒店内',area:'河北兴隆 · 雾灵山镇眼石村',time:'45–90 分钟',
    photo:'valley',alt:'庭院树荫下的木桥',tag:'抵达日',
    intro:'沿着木桥走回庭院，把抵达后的第一段时间留给山谷。',
    walk:'办好入住后，沿庭院的木桥走一圈，听听溪水，再到茶室歇脚。傍晚可以去泡汤，入夜后提灯散步。',
    tip:'雨天可改在休息厅看窗景。',
    dest:'阿那亚澜也酒店',point:'117.506545,40.532502',
    ref:'阿那亚 · 雾灵山',url:'https://www.aranya.cc/wen-lu-du-jia/wu-ling-shan.html'
  },
  {
    id:15,name:'兴隆溶洞',region:'兴隆',area:'河北兴隆 · 雾灵山镇陶家台村',time:'1–2 小时',
    photo:'cave',alt:'洞壁上的钟乳石与层叠沉积',tag:'亲子探索',
    intro:'从山林走进地下，找一找像帘幕一样垂下来的钟乳石。',
    walk:'沿开放步道走，先看从洞顶向下生长的钟乳石，再找地面向上的石笋。带孩子来，可以让他们挑一处最像水帘的石壁，听听讲解员怎么解释它的形成。',
    tip:'景区有过施工闭园公告。出发前请确认是否接待、入洞批次和推车通行条件。洞内可能湿滑，请穿防滑鞋，勿触摸沉积物。',
    dest:'兴隆溶洞',point:'117.494431,40.491082',flag:'先确认开园',
    ref:'兴隆县政府 · 景区规划',url:'https://www.hbxl.gov.cn/attach/0/490142479c5a42e297c8f454715cabef.pdf#page=6',
    check:'https://gs.ctrip.com/html5/you/sight/xinglong2528/1730160.html'
  },
  {
    id:16,name:'兴隆山景区',region:'兴隆',area:'河北兴隆 · 大水泉乡迷子地村',time:'3–5 小时',
    photo:'cliff',alt:'山崖间的栈道与谷地',tag:'山间栈道',
    intro:'沿着岩壁转过一道弯，峡谷就换了一个角度。',
    walk:'从景区停车场按指引前往游客换乘中心，先了解当日可走的线路。选一段开放栈道，近看岩壁的断面和缝隙，再到观景处看两侧山峰的落差。',
    tip:'这里是承德兴隆山，和酒店所在的雾灵山分属不同景区。先确认季节运营、换乘和返程安排。同行人如果畏高，提前询问绕开高空项目的路线。',
    dest:'承德兴隆山景区停车场',point:'117.832928,40.482482',
    ref:'北京旅游网 · 兴隆山',url:'https://s.visitbeijing.com.cn/attraction/120928'
  },
  {
    id:17,name:'金山岭长城',region:'滦平',area:'河北承德 · 滦平县',time:'3–4 小时',
    photo:'jinshanling',alt:'山脊上连绵起伏的城墙与敌楼',tag:'长城摄影',
    intro:'在开阔处看敌楼连成一线，走近了再细看砖墙和窗洞。',
    walk:'到游客中心确认出入口和摆渡安排，按体力选一段开放城墙往返。沿途找一处视野好的平台，把最近的敌楼放在前景，等远山和城墙的明暗层次变清楚。',
    tip:'冬春淡季（春节假期除外），正门、东门和东五眼楼、桃春楼的开放时段有调整。下山前留意返程摆渡。',
    dest:'金山岭长城游客中心',point:'117.248137,40.697156',
    ref:'滦平县政府 · 2026年12月14日冬春公告',url:'https://www.lpx.gov.cn/art/2026/12/14/art_3424_1132917.html'
  },
  {
    id:18,name:'古北水镇',region:'密云',area:'北京密云 · 古北口镇',time:'3–5 小时',
    photo:'gubei',alt:'暮色里的水镇、塔楼和河面倒影',tag:'水岸夜景',
    intro:'午后沿河走过石桥，等灯影一点点落在水面上。',
    walk:'先在河边记住一座桥，再挑一条支巷慢慢逛。傍晚回到同一座桥，从原来的角度拍一次亮灯后的倒影。想轻松一点，可以把登长城留给另一天。',
    tip:'水镇和司马台长城的票种需分别核对。看夜景前，记好停车位置和返程时间。',
    dest:'古北水镇游客接待中心',point:'117.268890,40.646009',
    ref:'密云区文旅局 · 古北水镇',url:'https://www.bjmy.gov.cn/stmy/mywl/lvjq/202301/t20230103_95391.html'
  },
  {
    id:19,name:'司马台长城',region:'密云',area:'北京密云 · 古北水镇一带',time:'2–3 小时',
    photo:'simatai',alt:'长城石阶和山顶敌楼，楼段示意',tag:'登高远望',
    intro:'从水镇抬头看山，再从城墙上回望山谷。',
    walk:'导航先到古北水镇游客接待中心，按景区指引前往长城检票处。根据开放楼段和体力选折返点。若还要逛水镇，可以先登城，再把下午的时间留给街巷。',
    tip:'只走景区正式开放段。不要从西段自行穿越。日游、夜游和索道安排需分别确认。配图仅作长城景观参考，不代表当前开放楼段。',
    dest:'古北水镇游客接待中心',point:'117.268890,40.646009',
    ref:'北京市政府 · 司马台开放范围',url:'https://www.beijing.gov.cn/hudong/gfxwjzj/qjfkxx/202607/t20260706_4749143.html'
  },
  {
    id:20,name:'东极仙谷自然风景区',region:'密云',area:'北京密云 · 新城子镇花园村',time:'按季节安排',
    photo:'dongji',alt:'花园村山脚的民居，村落环境参考',tag:'山林漫步',flag:'季节性开放',
    intro:'春天看山花，秋天看坡面上的树叶一层层变色。',
    walk:'景区位于雾灵山北麓。确认开园后，先在入口了解开放范围，选一段林间步道往返。春季可以留意坡面的花期，秋季适合在开阔处看落叶松和桦树。图中为花园村周边环境，非景区入口。',
    tip:'冬季请先确认营业和森林防火安排。休园时可收藏到下一次出游，不要进入封闭区域。',
    dest:'东极仙谷自然风景区',point:'117.497174,40.645669',
    ref:'新城子镇政府 · 东极仙谷',url:'https://www.bjmy.gov.cn/stmy/zjmy/zjgk/xczz/lyxx/202301/t20230103_192304.html',
    check:'https://gs.ctrip.com/html5/you/sight/beijing1/67052.html'
  }
];
const guideModal=$('#outing');
const nearby=outings.slice(1);
const onsiteCount=data.length;
for(const place of nearby)data[place.id]=[3,place.name];

function directions(place){
  return 'https://uri.amap.com/navigation?to='+place.point+','+encodeURIComponent(place.dest)+'&mode=car&coordinate=gaode';
}
function showOuting(place){
  const picture=$('#outing img');
  picture.src=photoPath(place.photo);
  picture.alt=place.alt;
  $('#outingTitle').textContent=place.name;
  const duration=/小时|分钟/.test(place.time)?'建议游玩 '+place.time+'（不含往返）':place.time;
  $('#outingMeta').textContent=place.area+' · '+duration;
  $('#outingWalk').textContent=place.walk;
  $('#outingTip').textContent=place.tip;
  $('#destination').textContent='导航终点 · '+place.dest;
  $('#navigate').href=directions(place);
  $('#outSource').href=place.url;
  $('#outSource').textContent=place.ref+' ↗';
  $('#outCheck').hidden=!place.check;
  $('#outCheck').href=place.check||place.url;
  $('#outSave').dataset.save=place.id;
  render();
  guideModal.showModal();
  guideModal.scrollTop=0;
}
$('#excursions').innerHTML=nearby.map(p=>
  '<article data-region="'+p.region+'"><button class="readGuide" aria-label="查看'+p.name+'详情">'+
  '<img loading="lazy" src="'+photoPath(p.photo)+'" alt="'+p.alt+'"><span>'+p.tag+'</span>'+
  '<small>'+p.area+'</small><h3>'+p.name+'</h3><p>'+p.intro+'</p></button>'+
  '<div class="guideMeta">'+(p.flag||'建议游玩')+' · '+p.time+'</div>'+
  '<div class="guideActions"><button class="pill" data-open="'+p.id+'">查看详情</button>'+
  '<button class="save" data-save="'+p.id+'"></button></div></article>'
).join('');
all('#excursions article').forEach((card,i)=>{
  card.querySelector('.readGuide').onclick=card.querySelector('[data-open]').onclick=()=>showOuting(nearby[i]);
});
$('#valleyInfo').onclick=()=>showOuting(outings[0]);
const guideFilters=all('#guideFilters button');
guideFilters.forEach(btn=>btn.onclick=()=>{
  guideFilters.forEach(x=>x.setAttribute('aria-pressed',x===btn));
  all('#excursions article').forEach(card=>card.hidden=!!btn.value && card.dataset.region!==btn.value);
});
function dateLabel(value,year=true){
  const [y,m,d]=value.split('-').map(Number);
  return (year?y+'年':'')+m+'月'+d+'日';
}
function dateRange(){
  return dateLabel(plan.start)+'至'+dateLabel(plan.end,plan.start.slice(0,4)!==plan.end.slice(0,4));
}
function refreshPlanRows(){
  const ids=[...plan.items].sort((a,b)=>Number(a>=onsiteCount)-Number(b>=onsiteCount));
  if(plan.room)ids.unshift(data.findIndex(row=>row[1]===plan.room));
  const when=validDates()?dateRange()+'，共'+nights()+'晚':
    !plan.start&&!plan.end?'还没选日期':plan.start&&plan.end?'请检查日期':'日期还没选全';
  const choices=ids.map(i=>data[i][1]).join(' + ');
  $('#recap').textContent=validDates()?'你选了：'+[when,choices].filter(Boolean).join('，')+'。':
    when+'。'+(choices?'已选：'+choices+'。':'');
  const list=$('#planRows');
  list.replaceChildren();
  for(const id of ids){
    const row=document.createElement('div');
    const place=outings.find(p=>p.id===id);
    const category=id<3?'房型':id<onsiteCount?'体验':'景点';
    row.dataset.category=category;
    const kind=document.createElement('span');
    kind.textContent=category;
    const name=document.createElement(place?'button':'strong');
    name.textContent=data[id][1];
    row.append(kind,name);
    if(place){
      name.onclick=()=>showOuting(place);
      name.setAttribute('aria-label','查看'+place.name+'详情');
      const route=document.createElement('a');
      route.href=directions(place);
      route.rel='noopener';
      route.target='_blank';
      route.textContent='导航 ↗';
      route.setAttribute('aria-label','导航至'+place.dest);
      row.append(route);
    }
    const remove=document.createElement('button');
    remove.className='remove';
    remove.textContent='移除';
    remove.setAttribute('aria-label','移除'+data[id][1]);
    remove.onclick=()=>toggleSaved(id);
    row.append(remove);
    list.append(row);
  }
  if(!ids.length)list.textContent='从页面上选择房型、体验或景点，就能在这里一起查看。';
  $('#clear').hidden=!ids.length&&!plan.start&&!plan.end;
}

// 行程只存日期、房型和体验编号。
const planner=$('#planner'), arrive=$('#arrive'), leave=$('#leave');
const key='lanye-plan-v2', day=86400000;
const today=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const nextDay=date=>new Date(Date.parse(date)+day).toISOString().slice(0,10);
const titles=ids=>ids.map(id=>data[id][1]).join('、');
const defaults=()=>({start:'',end:'',room:'',items:[]});
let plan=defaults(), backup, timer;
function notify(text,trigger){
  clearTimeout(timer);
  const notice=$('#notice');
  (guideModal.open?guideModal:planner.open?planner:document.body).append(notice);
  notice.textContent=text;
  notice.classList.toggle('above',!!trigger && trigger.getBoundingClientRect().bottom>innerHeight-110);
  timer=setTimeout(()=>notice.textContent='',2500);
}
function restore(saved){
  arrive.value=saved?.start||'';
  leave.value=saved?.end||'';
  const room=rooms.some((_,i)=>data[i][1]===saved?.room)?saved.room:'';
  const items=Array.isArray(saved?.items)?saved.items.filter(i=>Number.isInteger(i)&&i>=3&&i<data.length):[];
  plan={start:arrive.value,end:leave.value,room,items:[...new Set(items)]};
}
function storageWarning(){
  $('#storage').textContent='浏览器禁止本地保存，关闭页面后行程会丢失。';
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
  for(const field of [arrive,leave]){
    field.nextElementSibling.textContent=field.value?dateLabel(field.value):'选择日期';
  }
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
  refreshPlanRows();
  try{localStorage.setItem(key,JSON.stringify(plan))}catch{storageWarning()}
}
function changeItem(i){
  if(i<3){
    plan.room=plan.room===data[i][1]?'':data[i][1];
  }else{
    plan.items=plan.items.includes(i)?plan.items.filter(id=>id!==i):[...plan.items,i];
  }
  render();
}
function toggleSaved(i){
  changeItem(i);
  const saved=i<3?plan.room===data[i][1]:plan.items.includes(i);
  const trigger=guideModal.open?$('#outSave'):$('article [data-save="'+i+'"]');
  notify(data[i][1]+(saved?'已加入行程':'已移出行程'),planner.open&&!guideModal.open?null:trigger);
}
all('[data-save]').forEach(btn=>btn.onclick=()=>toggleSaved(Number(btn.dataset.save)));
function openPlan(){
  render();
  planner.showModal();
  $('.planBody').scrollTop=0;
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
// 只在键盘逐段编辑时露出原生日期字段，便于看清光标所在位置。
for(const field of [arrive,leave]){
  field.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){
      if(field.showPicker){e.preventDefault();field.showPicker()}
    }else if(/^(\d|Arrow\w+|Delete|Backspace)$/.test(e.key))field.classList.add('typing');
  };
  field.onblur=field.onpointerdown=()=>field.classList.remove('typing');
}
arrive.onchange=leave.onchange=()=>{
  plan.start=arrive.value;
  plan.end=leave.value;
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
  return [validDates()?dateRange()+'（'+nights()+' 晚）':'',
    plan.room?'意向房型为'+plan.room:'',plan.items.some(i=>i<onsiteCount)?'想体验'+titles(plan.items.filter(i=>i<onsiteCount)):'',
    plan.items.some(i=>i>=onsiteCount)?'周边游玩计划为'+titles(plan.items.filter(i=>i>=onsiteCount)):''].filter(Boolean).join('，');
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
  e.preventDefault();
  if(!checkPlan())return;
  prefill('我想咨询以下行程。'+summary()+'。');
  planner.close();
  message.scrollTop=0;
  message.scrollIntoView({block:'center'});
  message.classList.add('filled');
  setTimeout(()=>message.classList.remove('filled'),2600);
  notify('已带入你的行程');
};
const copyDialog=$('#manual'),copyField=$('#manual textarea'),confirmCopy=$('#confirmCopy');
function previewCopy(text,manual=false){
  $('#copyTitle').textContent=manual?'请手动复制以下内容':'行程预览';
  confirmCopy.hidden=manual;
  copyField.value=text;
  if(!copyDialog.open)copyDialog.showModal();
  copyField.scrollTop=0;
  if(manual){copyField.focus();copyField.select()}
}
async function copy(text,success){
  try{
    await navigator.clipboard.writeText(text);
    copyDialog.close();
    notify(success);
  }catch{
    previewCopy(text,true);
  }
}
confirmCopy.onclick=()=>copy(copyField.value,'行程已复制，可发给同行人');
$('#copyAddress').onclick=()=>copy(address,'酒店地址已复制');
$('#copyInquiry').onclick=()=>{
  if(!message.value.trim()){error(message,'请填写咨询需求');message.focus();return}
  copy(message.value.trim(),'需求已复制，未附带姓名和手机号');
};
$('#copyPlan').onclick=()=>{
  if(!checkPlan())return;
  const details=[hotel+' · 出行计划（未预订）',validDates()?dateRange()+'（'+nights()+'晚）':'还没选日期',
    '房型：'+(plan.room||'未选择'),'体验：'+(titles(plan.items.filter(i=>i<onsiteCount))||'未选择'),
    '景点：'+(titles(plan.items.filter(i=>i>=onsiteCount))||'未选择'),
    address,'订房电话 +8620-86009099','其他咨询 +86-314-5659999',$('.actions a').href];
  previewCopy(details.join('\n'));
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
  notify('日历文件已导出，含入住和离店日期，共'+nights()+'晚');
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



