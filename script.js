'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const pad = n => String(n).padStart(2, '0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const work = id => works.find(item => item.id === id);
const cover = item => 'assets/covers/' + (item.cover || item.id) + '.webp';
const save = (key, val) => { try { localStorage.setItem('hc.' + key, val); } catch {} };
const viewer = $('#viewer');
const collection = $('#projects');
const categories = ['全部', '实时渲染', '影视特效', '程序化', '工具开发', 'AI', '独立游戏'];
let group = '全部', visible = [], selected, returnFocus, slideIndex = 0;
let sceneRequest = 0, toastTimer;

function themeButton() {
  const light = document.documentElement.dataset.theme === 'light';
  $('#theme').innerHTML = icon(light ? 'moon' : 'sun');
  $('#theme').title = light ? '切换深色主题' : '切换浅色主题';
  $('#theme').setAttribute('aria-label', $('#theme').title);
}
themeButton();
$('#theme').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  save('theme', root.dataset.theme);
  themeButton();
};
function menu(open) {
  $('.top').classList.toggle('open', open);
  $('#toggle').setAttribute('aria-expanded', open);
  $('#toggle').setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  $('#toggle').innerHTML = icon(open ? 'close' : 'menu');
}
$('#toggle').onclick = () => menu(!$('.top').classList.contains('open'));
document.addEventListener('click', e => {
  if ($('.top.open') && !e.composedPath().includes($('#toggle'))) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('.top.open')) {menu(false); $('#toggle').focus();}
});
function markPage() {
  $('.top').classList.toggle('scrolled', scrollY > 24);
  const bio = $('#about').getBoundingClientRect().top < innerHeight * .44 || scrollY + innerHeight >= document.body.offsetHeight - 3;
  const portfolio = $('#portfolio').getBoundingClientRect().top < 160;
  const id = bio ? 'about' : portfolio ? group === '独立游戏' ? 'games' : 'portfolio' : 'home';
  if ($('#nav [aria-current]')?.hash === '#' + id) return;
  all('#nav a').forEach(a => {
    if (a.hash === '#' + id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll',markPage,{passive:true});
addEventListener('resize',markPage);

// No timed rotation. The chosen artwork stays visible until the visitor switches it.
const town = $('.scenery .current');
town.decode().then(() => $('.scenery').classList.add('ready')).catch(() => {});
const scenes = ['hiyori','cloud','fx','west'];
const backdrops = ['evening','cloud','fx','west'];
const ticks = scenes.map((id,i) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label','展示' + work(id).title);
  button.setAttribute('aria-pressed',i === 0);
  button.onclick = () => scene(i);
  $('#ticks').append(button);
  return button;
});
async function scene(i) {
  const n = (i + scenes.length) % scenes.length;
  const serial = ++sceneRequest;
  slideIndex = n;
  const image = n === 0 ? town : new Image();
  if (n !== 0) {
    image.alt = '';
    image.className = 'still art-' + n;
    image.src = 'assets/covers/' + backdrops[n] + '.webp';
  }
  try {await image.decode();} catch { if (serial === sceneRequest) notify('封面加载失败，请重试'); return; }
  if (serial !== sceneRequest) return;
  const old = $('.scenery .current');
  if (image === old) return;
  if (image !== town) $('.scenery').append(image);
  image.getBoundingClientRect();
  image.classList.add('current');
  old.classList.remove('current');
  if (old !== town) setTimeout(() => old.remove(), 650);
  $('#number').textContent = pad(n+1);
  $('.scene-name span').textContent = work(scenes[n]).title;
  $('.scene-name').href = '#' + scenes[n];
  ticks.forEach((el,j) => el.setAttribute('aria-pressed', j === n));
}
$('#previous').onclick = () => scene(slideIndex-1);
$('#next').onclick = () => scene(slideIndex+1);
let touch;
$('.hero').addEventListener('touchstart', e => {touch = e.touches[0];}, {passive:true});
$('.hero').addEventListener('touchend', e => {
  const end = e.changedTouches[0];
  if (touch && Math.abs(end.clientX-touch.clientX)>60 && Math.abs(end.clientY-touch.clientY)<45)
    scene(slideIndex + (end.clientX > touch.clientX ? -1 : 1));
}, {passive:true});

// Gallery and filters. No video is requested until its project is opened.
const filters = categories.map(name => {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => {
    filter(name);
    history.replaceState({group:name},'',name === '独立游戏' ? '#games' : '#portfolio');
    button.scrollIntoView({inline:'nearest',block:'nearest'});
  };
  $('#categories').append(button);
  return button;
});
function edgeMask() {
  const row=$('#categories');
  row.classList.toggle('at-end', row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
}
$('#categories').addEventListener('scroll', edgeMask, {passive:true});
addEventListener('resize', edgeMask);
edgeMask();
// Native lazy loading can start several screens ahead on slow connections.
const loadThumb = image => {
  if (!image.dataset.file) return;
  image.src = 'assets/fast/' + image.dataset.file + '.webp';
  delete image.dataset.file;
};
const thumbnails = 'IntersectionObserver' in window ? new IntersectionObserver(events => {
  for (const event of events) if (event.isIntersecting) {
    thumbnails.unobserve(event.target);
    loadThumb(event.target);
  }
}, {rootMargin:'120px 0px'}) : null;
const entries = new Map();
for (const item of works) {
  if (item.id === 'reel') continue;
  const a = document.createElement('a');
  a.className = 'entry ' + item.id;
  a.href = '#' + item.id;
  a.setAttribute('aria-haspopup','dialog');
  const badge = item.video ? icon('play') + item.duration : item.gallery ? icon('frames') + '0' + item.gallery.length : icon('up-right') + '原型';
  a.innerHTML = '<div class="thumb"><img decoding="async" alt="" data-file="' + (item.cover || item.id) + '">' +
    '<span class="stamp">' + badge + '</span></div>' +
    '<div class="caption"><h3>' + item.title + '</h3></div>' +
    '<span class="go">' + icon('up-right') + '</span>';
  collection.append(a);
  const image = a.querySelector('img');
  if (thumbnails) thumbnails.observe(image);
  else loadThumb(image);
  entries.set(item,a);
}
function filter(name) {
  group = name;
  visible = [];
  filters.forEach(b => b.setAttribute('aria-pressed',b.textContent === group));
  for (const [item,a] of entries) {
    a.hidden = name !== '全部' && !item.groups.includes(name);
    if (!a.hidden) visible.push(item);
  }
  $('#amount').textContent = pad(visible.length);
  markPage();
}
function layout(list) {
  collection.classList.toggle('list',list);
  $('#tiles').setAttribute('aria-pressed',!list);
  $('#rows').setAttribute('aria-pressed',list);
  save('layout',list ? 'list' : 'grid');
}
$('#tiles').onclick = () => layout(false);
$('#rows').onclick = () => layout(true);
try { if (localStorage.getItem('hc.layout') === 'list') layout(true); } catch {}

// Project viewer
const media = $('#media'), extras = $('#extras');
function stop() {
  const v = media.querySelector('video');
  if (v) {v.onerror=null; v.pause(); v.removeAttribute('src'); v.load();}
  media.replaceChildren();
}
function external(href,label) {
  const a=document.createElement('a');
  a.href=href; a.target='_blank'; a.rel='noopener noreferrer';
  a.innerHTML=label+icon('up-right');
  return a;
}
function showMedia(item, index, play) {
  stop();
  media.className='';
  all('.previews button').forEach(b => b.setAttribute('aria-pressed',Number(b.value)===index));
  if (index === -1) {
    const v = document.createElement('video');
    v.controls=true; v.playsInline=true; v.preload='metadata';
    v.setAttribute('aria-label',item.title);
    v.poster=cover(item);
    v.src=item.video.startsWith('assets/') ? item.video : mediaBase + encodeURIComponent(item.video);
    let backup = item.fallback;
    v.onerror=() => {
      if (!media.contains(v)) return;
      if (backup) {
        v.src=mediaBase+encodeURIComponent(backup);
        backup=null;
        if (play) v.play().catch(() => {});
      } else media.append(external(v.src,'播放失败，直接打开视频'));
    };
    media.append(v);
    if (play) v.play().catch(() => {});
  } else {
    const [src,label] = item.gallery[index];
    const img = new Image();
    img.src = src.startsWith('assets/showcase/') ? 'assets/covers/'+src.split('/').pop().replace('.png','.webp') : src;
    img.alt = label;
    const a = external(src,'');
    a.setAttribute('aria-label',label + '，打开原图');
    a.replaceChildren(img);
    media.append(a);
  }
}
function renderProject(item,play=false) {
  selected = item;
  stop();
  const i = visible.indexOf(item);
  $('#position').textContent = i<0 ? 'SHOWREEL' : pad(i+1) + '   /   ' + pad(visible.length);
  $('#project-name').textContent = item.title;
  $('#description').textContent = item.description;
  $('#labels').textContent = item.tags.join('   /   ');
  extras.replaceChildren();
  media.className='';
  if (item.id==='campus') {
    media.className='prototype';
    const image = new Image();
    image.src=cover(item);
    image.alt='校园服务小程序首页原型';
    media.append(image);
    extras.append(external('https://quick-tree-52593487.aisite.pixso.design','在 Pixso 打开原型'));
  } else {
    if (item.gallery) {
      const previews=document.createElement('div');
      previews.className='previews';
      const options=item.gallery.map((entry,idx)=>[idx,entry[1]]);
      if (item.video) options.unshift([-1,'宣传视频']);
      for (const [idx,label] of options) {
        const btn = document.createElement('button');
        btn.value=idx; btn.textContent=label;
        btn.onclick=()=>showMedia(item,idx,true);
        previews.append(btn);
      }
      extras.append(previews);
    }
    showMedia(item,item.video ? -1 : 0,play);
    if (item.id==='hiyori') extras.append(external('assets/showcase/credits.txt','素材署名'));
    if (item.id==='destiny') {
      const note = document.createElement('p');
      note.textContent='我的职责包括客户端开发、策划、导演、后期制作与配音。';
      const links=document.createElement('div');
      links.className='game-links';
      const share='https://pan.baidu.com/s/1g73O1lh_xacVnOdasa6IsA?pwd=kyd4';
      const copy=document.createElement('button');
      copy.innerHTML=icon('copy')+'复制链接';
      copy.onclick=async()=>{
        try {await navigator.clipboard.writeText(share);copy.textContent='已复制';}
        catch {
          if (extras.querySelector('.manual')) return;
          const text=document.createElement('p');
          text.className='manual';text.textContent=share;
          extras.append(text);
        }
      };
      links.append(external(share,'下载 Demo · 提取码 kyd4'),copy,
        external('https://pan.baidu.com/s/1V5rqULloIiLVQ8TBfju5Pg?pwd=u8mv','备用链接 · u8mv'));
      extras.append(note,links);
    }
  }
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop=0;
}
function move(delta) {
  const i = visible.indexOf(selected);
  const next = visible[i<0 ? (delta>0 ? 0 : visible.length-1) : (i+delta+visible.length)%visible.length];
  history.replaceState(history.state,'','#'+next.id);
  renderProject(next,true);
}
$('#prev-work').onclick = () => move(-1);
$('#next-work').onclick = () => move(1);
function dismiss() {
  stop();
  if (viewer.open) viewer.close();
  if (returnFocus) returnFocus.focus({preventScroll:true});
  returnFocus=null;
}
function closeWork() {
  dismiss();
  if (history.state?.project) history.back();
  else history.replaceState({},'','#'+(scrollY>100?'portfolio':'home'));
}
$('#close-work').onclick=closeWork;
viewer.oncancel=e=>{e.preventDefault();closeWork();};
viewer.onclick=e=>{
  if (e.target !== viewer) return;
  const box=viewer.getBoundingClientRect();
  if (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) closeWork();
};
viewer.onkeydown=e=>{
  if (e.target.tagName==='VIDEO' || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key==='ArrowLeft') move(-1);
  if (e.key==='ArrowRight') move(1);
};

function navigate(hash, instant) {
  const games=hash==='#games';
  if (games || hash==='#portfolio') filter(games?'独立游戏':history.state?.group || '全部');
  const target = document.getElementById(games?'portfolio':hash.slice(1));
  if (target) target.scrollIntoView({behavior:instant||reduced.matches?'instant':'smooth'});
  if (games || hash==='#portfolio') {
    const row=$('#categories'), active=filters.find(btn=>btn.getAttribute('aria-pressed')==='true');
    row.scrollLeft=active.offsetLeft - row.clientWidth/2;
  }
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const item = work(a.hash.slice(1));
  if (item) {
    returnFocus=a;
    history.pushState({project:true},'',a.hash);
    renderProject(item,true);
  } else {
    if (location.hash!==a.hash) history.pushState({group:a.hash==='#games'?'独立游戏':'全部'},'',a.hash);
    else if (a.hash==='#portfolio') history.replaceState({group:'全部'},'',a.hash);
    navigate(a.hash,false);
  }
});
addEventListener('popstate',()=>{
  const item=work(location.hash.slice(1));
  if (item) renderProject(item);
  else if (viewer.open) dismiss();
  else if (location.hash==='#games' || location.hash==='#portfolio') {
    filter(location.hash==='#games'?'独立游戏':history.state?.group || '全部');
    const on=filters.find(b=>b.getAttribute('aria-pressed')==='true');
    $('#categories').scrollLeft = on.offsetLeft - $('#categories').clientWidth/2;
  }
});
function notify(msg) {
  clearTimeout(toastTimer);
  $('#toast').textContent=msg;
  toastTimer=setTimeout(()=>$('#toast').textContent='',2600);
}
all('[data-copy]').forEach(b=>b.onclick=async()=>{
  try {await navigator.clipboard.writeText(b.dataset.copy); notify('已复制到剪贴板');}
  catch {
    const range=document.createRange();
    range.selectNodeContents(b.previousElementSibling);
    const s=getSelection();
    s.removeAllRanges(); s.addRange(range);
    notify('已选中，请手动复制');
  }
});
filter('全部');
const initial=work(location.hash.slice(1));
if (initial) renderProject(initial);
else if (location.hash) requestAnimationFrame(()=>navigate(location.hash,true));
markPage();
