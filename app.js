'use strict';
const $ = selector => document.querySelector(selector);
const main = $('main'), dialog = $('dialog'), input = $('input');
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24">${icons[name]}</svg>`;
const esc = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const all = [...posts].sort((a,b)=>b.date.localeCompare(a.date));
const get = id => all.find(p=>p.id===id);
const picks = site.featured.map(get).filter(Boolean).slice(0,3);
const categories = ['全部',...new Set(all.map(p=>p.category))];
let category='全部', index=0;
const pad = n=>String(n).padStart(2,'0');
const url = p => '#read/'+encodeURIComponent(p.id);
const minutes = p => Math.max(1,Math.ceil(p.sections.flat().join('').length/350));
const date = p => esc(p.date.replaceAll('-','.'));
const art = p => `<img src="art/${esc(p.art)}.svg" alt="">`;
const meta = p => `<div class="meta"><span>${esc(p.category)}</span> <time>${date(p)}</time> · ${minutes(p)} 分钟阅读</div>`;
let saved = new Set();
try {saved=new Set(JSON.parse(localStorage.getItem('ai-saved')||'[]'))}catch{}
function bookmark(p){
  const marked=saved.has(p.id);
  return `<button class="mark" data-save="${esc(p.id)}" aria-label="${marked?'取消收藏':'收藏文章'}" aria-pressed="${marked}">${icon('Bookmark')}</button>`;
}
function hero(){
  const p=picks[index];
  if(!p)return '';
  const parts=p.title.split('，');
  const title=parts.length===2?esc(parts[0])+'，<br>'+esc(parts[1]):esc(p.title);
  return `<section class="hero" aria-label="精选文章">
    <div class="lead"><div class="label"><i></i>精选文章 <span>FEATURED</span></div>
      <h1><a href="${url(p)}">${title}</a></h1><p>${esc(p.summary)}</p>
      <a class="read" href="${url(p)}">阅读全文 ${icon('ArrowRight')}</a>
    </div>
    <a class="heroArt" href="${url(p)}" aria-label="${esc(p.title)}">${art(p)}</a>
    ${picks.length>1?`<div class="switch"><span>${pad(index+1)} <em>/</em> ${pad(picks.length)}</span>
    <button data-step="-1" aria-label="上一篇精选">${icon('ArrowLeft')}</button><button data-step="1" aria-label="下一篇精选">${icon('ArrowRight')}</button></div>`:''}
  </section>`;
}
function card(p){
  return `<article class="card"><a href="${url(p)}"><div class="cover" style="background:${esc(p.color)}">${art(p)}</div>
  ${meta(p)}<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></a>${bookmark(p)}</article>`;
}
function cards(items){
  return items.length?'<div class="grid">'+items.map(card).join('')+'</div>':'<p class="empty">点击文章的书签图标，收藏的文章会保存在当前浏览器。</p>';
}
function listing(){
  return `<div class="section"><h2>最新文章</h2><div class="filters">${categories.map((c,i)=>`<button data-tag="${i}" aria-pressed="${category===c}">${esc(c)}</button>`).join('')}</div></div>`+cards(all.filter(p=>category==='全部'||p.category===category));
}
function item(p){
  return `<a class="row" href="${url(p)}"><time>${date(p)}</time><strong>${esc(p.title)}</strong><small>${esc(p.category)}</small>${icon('ChevronRight')}</a>`;
}
function linkAttrs(link){
  if(/^https?:\/\//.test(link))return `href="${esc(link)}" target="_blank" rel="noopener noreferrer"`;
  if(/^downloads\/[\w-]+\.(pptx|zip)$/.test(link))return `href="${esc(link)}" download`;
  return '';
}
// 文章里的链接只引用 sources 中的键名，正文保持纯文本转义。
function inline(text){
  return esc(text).replace(/\[([^\]]+)\]\((\w+)\)/g,(_,label,key)=>{
    const attrs=linkAttrs(sources[key]?.[2]||'');
    return attrs?`<a ${attrs}>${label}</a>`:label;
  });
}
function block(text){
  if(text.startsWith('|')){
    const [head,...rows]=text.split('\n').map(row=>row.slice(1).split('|'));
    return '<table><thead><tr>'+head.map(t=>'<th scope="col">'+inline(t)+'</th>').join('')+
      '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((t,i)=>
        `<td data-label="${esc(head[i])}">${inline(t)}</td>`).join('')+'</tr>').join('')+'</tbody></table>';
  }
  if(text.startsWith('> '))return '<blockquote>'+inline(text.slice(2))+'</blockquote>';
  return '<p>'+inline(text)+'</p>';
}
function chapters(p){
  const toc=p.toc?`<div class="toc" id="contents" tabindex="-1"><b>本文目录</b>${p.sections.map(([title],i)=>
    `<button data-jump="part-${i}"><span>${pad(i+1)}</span>${esc(title)}</button>`).join('')}</div>`:'';
  return toc+p.sections.map(([title,...texts],i)=>
    `<h2 id="part-${i}" tabindex="-1">${esc(title)}</h2>`+texts.map(block).join('')+
    (p.toc?'<button class="up" data-jump="contents">返回目录 ↑</button>':'')).join('');
}
function resource(key){
  const [title,note,link]=sources[key];
  const attrs=linkAttrs(link);
  if(!attrs)return '';
  return `<a class="source" ${attrs}><span><b>${esc(title)}</b><small>${esc(note)}</small></span>${icon('ArrowUpRight')}</a>`;
}
function article(p){
  return `<article class="reader"><a class="back" href="#home">${icon('ArrowLeft')} 返回首页</a>
    ${meta(p)}<h1>${esc(p.title)}</h1><p class="intro">${esc(p.summary)}</p>
    <div class="commands">${bookmark(p)}<button id="share">${icon('Link')} 复制链接</button></div>
    ${chapters(p)}
    ${p.refs.length?'<h2>原文与参考资料</h2>'+p.refs.map(resource).join(''):''}
    <h2>继续阅读</h2>${all.filter(e=>e!==p).sort((a,b)=>Number(b.category===p.category)-Number(a.category===p.category)).slice(0,2).map(item).join('')}
  </article>`;
}
function page(title,content){
  return '<section class="page"><h1>'+esc(title)+'</h1>'+content+'</section>';
}
function menu(open){
  $('nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').setAttribute('aria-label',open?'收起导航':'展开导航');
  $('#menu').innerHTML=icon(open?'X':'Menu');
}
function route(){
  menu(false);dialog.close();
  const route=location.hash.slice(1)||'home';
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+route));
  const p=all.find(p=>url(p)===location.hash);
  if(p)main.innerHTML=article(p);
  else if(route==='archive'){
    const years=[...new Set(all.map(p=>p.date.slice(0,4)))];
    main.innerHTML=page('文章归档',years.map(y=>'<h2>'+esc(y)+'</h2>'+all.filter(p=>p.date.startsWith(y)).map(item).join('')).join(''));
  }else if(route==='resources')main.innerHTML=page('资源库',Object.keys(sources).map(resource).join(''));
  else if(route==='saved')main.innerHTML=page('我的收藏',cards(all.filter(p=>saved.has(p.id))));
  else if(route==='about')main.innerHTML=page('关于 '+site.name,`<p>${esc(site.intro)}</p><a class="read" href="#archive">浏览全部文章 ${icon('ArrowRight')}</a>`);
  else main.innerHTML=hero()+'<section id="listing">'+listing()+'</section>';
  document.title=(p?.title||$('nav .active')?.textContent||'首页')+' · '+site.name+' | '+site.englishName;
  window.scrollTo(0,0);
}
function results(){
  const term=input.value.trim().toLowerCase();
  const items=all.filter(p=>[p.title,p.summary,p.category,...p.sections.flat()].join(' ').toLowerCase().includes(term));
  const keys=Object.keys(sources).filter(k=>term&&sources[k].join(' ').toLowerCase().includes(term));
  $('#results').innerHTML=items.map(item).join('')+keys.map(resource).join('')||'<p>没有找到匹配内容，试试其他关键词。</p>';
}
function search(){menu(false);input.value='';results();dialog.showModal();input.focus();}
function theme(mode){
  document.documentElement.dataset.mode=mode;
  $('#theme').innerHTML=icon(mode==='dark'?'Sun':'Moon');
  $('#theme').setAttribute('aria-label',mode==='dark'?'切换浅色模式':'切换深色模式');
  try{localStorage.setItem('ai-mode',mode)}catch{}
}
$('.brand b').textContent=site.name;
$('footer a').textContent='© '+new Date().getFullYear()+' '+site.name+' · '+site.englishName;
$('#toplink').onclick=e=>{e.preventDefault();window.scrollTo(0,0);};
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'));
$('#theme').onclick=()=>theme(document.documentElement.dataset.mode==='dark'?'light':'dark');
$('#search').innerHTML=icon('Search')+'<span>搜索文章</span><kbd>'+(navigator.platform.includes('Mac')?'⌘':'Ctrl')+' K</kbd>';
$('#search').onclick=search;
$('#close').innerHTML=icon('X');
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a'))dialog.close();};
input.oninput=results;
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();}
  if(e.key==='Escape')menu(false);
});
document.addEventListener('click',async e=>{
  if(!e.composedPath().includes($('#menu'))&&$('nav').classList.contains('open'))menu(false);
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.jump){
    const target=document.getElementById(d.jump);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  if(d.tag!=null){category=categories[+d.tag];$('#listing').innerHTML=listing();}
  if(d.step){index=(index+Number(d.step)+picks.length)%picks.length;$('.hero').outerHTML=hero();}
  if(d.save){
    if(saved.has(d.save))saved.delete(d.save);else saved.add(d.save);
    try{localStorage.setItem('ai-saved',JSON.stringify([...saved]))}catch{}
    if(location.hash==='#saved')route();else b.outerHTML=bookmark(get(d.save));
  }
  if(b.id==='share'){
    try{await navigator.clipboard.writeText(location.href);b.textContent='链接已复制';}
    catch{window.prompt('复制文章地址',location.href);}
  }
});
window.addEventListener('hashchange',route);
theme(document.documentElement.dataset.mode||'light');
route();
