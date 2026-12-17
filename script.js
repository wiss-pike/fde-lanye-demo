const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

// 固定种子，保证每次打开的林线、石岸与水纹一致
let seed = 1933;
function random() {
  seed = seed * 16807 % 2147483647;
  return seed / 2147483647;
}
function draw(id, count, shape) {
  $('#'+id).innerHTML = Array.from({length: count}, (_,i)=>shape(i)).join('');
}
function stamp(name,x,y,s,color='') {
  return '<use href="#'+name+'" transform="translate('+x+' '+y+') scale('+s+')" color="'+color+'"/>';
}
draw('forest',130,i=>{
  const x=442+i*4;
  return stamp('pine',x,410-(x-442)*.44+random()*25,.15+random()*.42,'#607962');
});
draw('water',100,()=>{
  const x=random()*900, y=430+random()*155;
  return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(5+random()*51)+'" ry="1.2" opacity=".55" fill="'+(Math.abs(x-545)<60?'#ffdb8b':'#fff9e4')+'"/>';
});
draw('bank',26,i=>i<11?stamp('pine',795+random()*160,438,1+random()*1.8,'#364e3e'):
  stamp('rock',510+(i-11)*31,436+random()*21,.45+random()*.85));
draw('front',32,i=>{
  const x=i<12?i*29:544+(i-12)*22;
  return stamp('rock',x,(i<12?500+x*.35:600-(x-544)*.28)+random()*24,.9+random()*1.25);
});

const data = [
 [1,'大床房','Double Room','🛏️','想把周末留给两个人？先看看大床房。','双人出游','慢周末'],
 [1,'双床房','Twin Room','🛌','和朋友结伴来山里，想分床休息可以选这间。','朋友同行','分床休息'],
 [1,'套房','Suite','🛋️','带家人出游？可以先向酒店确认套房的入住人数。','家庭出游','同行计划'],
 [2,'露天风吕汤泉','Open-air Bath','♨️','走进溪谷里的露天汤泉，让紧绷了一周的肩膀慢慢放松。','露天泡汤','山谷'],
 [2,'SPA 与冥想','Spa & Meditation','🌿','想静一静，可以去瑜伽冥想空间，或为自己留一点做 SPA 的时间。','瑜伽','冥想'],
 [2,'庭院与茶室','Garden & Tea','🍵','在庭院散步，找个喜欢的角度拍照。走累了，再去茶室坐坐。','庭院散步','喝茶'],
 [3,'咖啡与烘焙','Coffee & Bakery','☕','留一个下午给咖啡和烘焙，和老朋友慢慢聊聊近况。','咖啡厅','烘焙'],
 [3,'从早餐到小酌','Dining & Bar','🍱','早起尝尝不同食堂的定食早餐。晚些时候，可以去日式餐厅或酒吧。','日式餐厅','酒吧'],
 [3,'提灯夜游','Lantern Walk','🏮','入夜后提灯走走。喜欢早起的话，第二天还可以碰碰运气，看日出云海。','夜游','日出云海'],
 [3,'亲子时光','Family Time','🧸','把时间交给小朋友，一起逛亲子中心，再到儿童乐园玩一会儿。','亲子中心','儿童乐园'],
 [3,'运动与欢唱','Sports & Karaoke','🏓','想运动就去健身房，或者约朋友打乒乓球。想唱歌就去 KTV。','健身房','KTV']
];
const reveal = new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){target.classList.add('seen');reveal.unobserve(target)}
}),{rootMargin:'60px'});
$('#cards').innerHTML=data.map(([type,title,en,icon,copy,...tags],i)=>
  '<article><i>'+icon+'</i><h3>'+title+'</h3><small>'+en+'</small><p>'+copy+
  (type===1?'价格以在线预订系统为准。':'')+'</p><div>'+tags.map(tag=>'<span>'+tag+'</span>').join('')+
  '</div><a class="pill" href="#contact" data-index="'+i+'">'+(type===1?'咨询此房型':'想体验这个')+'</a></article>').join('');
all('article').forEach(el=>reveal.observe(el));
const filters=all('.filters button');
filters.forEach((btn,index)=>btn.onclick=()=>{
  filters.forEach(item=>item.setAttribute('aria-pressed',item===btn));
  all('#cards article').forEach((card,i)=>card.hidden=!!index && data[i][0]!==index);
});

function toggle(open){
  $('#menu').setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('click',event=>{if(!event.target.closest('#menu')) toggle(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape')toggle(false)});

const fields=all('[required]'), message=$('textarea'), statusBox=$('output');
function error(field,text){
  field.setAttribute('aria-invalid',!!text);
  field.nextElementSibling.textContent=text;
}
let previous='';
all('[data-index]').forEach(link=>link.onclick=()=>{
  const [type,title]=data[link.dataset.index];
  const extra=previous && message.value.startsWith(previous)?message.value.slice(previous.length):message.value;
  previous=(type===1?'我想咨询':'我想体验')+title+'。';
  message.value=previous+extra;
  statusBox.textContent='';
  error(message,'');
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
