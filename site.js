/* Adapted from the two-column Anleeno Academic design and modal behavior.
   See licenses/Anleeno-MIT.txt. Plain JS so the same file works from disk. */
'use strict';
const $ = id => document.getElementById(id);
const tr = (en, cn) => zh ? cn : en;
const text = pair => tr(...pair);
const i = (key, size=18) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[key]}</svg>`;
const external = (url,label,cls='') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const github = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.18c-3.24.7-3.92-1.37-3.92-1.37-.53-1.36-1.3-1.72-1.3-1.72-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.26 3.39.96.1-.75.41-1.26.74-1.55-2.59-.29-5.31-1.29-5.31-5.76 0-1.27.45-2.3 1.2-3.12-.12-.29-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.2a11 11 0 0 1 5.83 0c2.22-1.51 3.2-1.2 3.2-1.2.63 1.6.23 2.79.11 3.08.75.82 1.2 1.85 1.2 3.12 0 4.48-2.72 5.46-5.32 5.75.42.36.79 1.07.79 2.16v3.22c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>`;
const rays = `<svg viewBox="0 0 40 40" width="37" height="37" aria-hidden="true"><g fill="none" stroke="#ed9a32" stroke-width="3.4" stroke-linecap="round"><path d="m7 20 4-14m5 18 13-13m-9 22 14-3"/></g></svg>`;
const sections=[['about','user-round','About','关于我'],['news','newspaper','News','动态'],['publications','book-open','Publications','论文'],['experience','briefcase-business','Experience','经历'],['awards','award','Awards','荣誉']];
const head=(title,end='')=>`<div class="section-heading"><h2>${title}</h2>${end}</div>`;
let expanded=false, first=false;
function save(){ try{localStorage.setItem('ry-preferences-v1',JSON.stringify(settings))}catch{} }
function themeButton(){
 const dark=root.dataset.theme==='dark';
 const next=dark?tr('Use light mode','切换浅色模式'):tr('Use dark mode','切换深色模式');
 $('theme').innerHTML=i(dark?'sun':'moon',20);
 $('theme').ariaLabel=next; $('theme').title=next;
}
function menu(open) {
  $('nav').classList.toggle('open',open);
  $('menu').innerHTML=i(open?'x':'menu',23);
  $('menu').setAttribute('aria-expanded',open);
  $('menu').ariaLabel=open?tr('Close menu','收起导航'):tr('Menu','展开导航');
}
function header(){
  $('skip').textContent=tr('Skip to content','跳转到正文');
  $('nav').ariaLabel=tr('Sections','导航');
  $('nav').innerHTML=sections.map(([id,icon,en,cn])=>`<a href="#${id}">${i(icon,17)}${tr(en,cn)}</a>`).join('');
  $('lang').innerHTML=i('languages',18)+tr('中文','EN');
  $('lang').ariaLabel=tr('切换到中文','Switch to English');
  $('up').innerHTML=i('arrow-up',21); $('up').ariaLabel=tr('Back to top','回到顶部'); themeButton();menu(false);
}
function about(){
  const p=profile;
  $('contact').innerHTML=`<h1>${tr(p.name,p.chinese)} <span>${tr(p.chinese,p.name)}</span></h1>
    <div class="role">${tr('PhD Student','博士研究生')}</div>
    <div class="school">${external(zh?'https://www.zju.edu.cn/':p.university,tr('Zhejiang University','浙江大学'))}</div>
    <div class="location">${i('map-pin',15)}${tr('Hangzhou, China','中国 · 杭州')}</div>
    <div class="social">
      <a href="mailto:${p.email}">${i('mail',17)}${tr('Email','邮箱')}</a>
      ${external(p.github,github+'GitHub')}
      ${external(p.hf,i('boxes',18)+tr('Models','模型'))}
    </div>
    <a class="cv" href="${p.cv}" target="_blank" rel="noopener">${i('file-text',18)}${tr('Curriculum Vitae','中英文学术简历')}${i('arrow-up-right',16)}</a>`;
  const advisor=external(p.advisor,tr('Prof. Yong Liu','刘勇教授'));
  const nanoMuse=external('https://github.com/nano-muse/nanoMuse','nanoMuse');
  const guangyi=external('https://lgy0404.github.io/',tr('Guangyi Liu','刘广义（Guangyi Liu）'));
  const collaborate=`<a href="mailto:${p.email}?subject=nanoMuse%20collaboration">${tr('Get in touch','来信交流与合作')}</a>`;
  $('about').innerHTML=`<h2>${tr('Hi, I’m Ronghao','你好，我是虞镕浩')}${rays}</h2>
   <p>${tr(`I’m a PhD student at the College of Control Science and Engineering, ${external(p.university,'Zhejiang University')}, advised by ${advisor}. I received my master’s degree in Computer Science and Technology from ShanghaiTech University.`,`我目前在${external(p.school,'浙江大学控制科学与工程学院')}攻读博士学位，导师为${advisor}。此前，我在上海科技大学获得计算机科学与技术硕士学位，师从杨锐教授。`)}</p>
   <p>${tr(`I study how models translate between <strong>language and human motion</strong>. My research combines <strong>latent reasoning</strong> and <strong>reinforcement learning</strong> to plan movements, generate 3D motion and describe it in words. I also work on vision-language-action models for robot manipulation.`,`我研究如何让模型在<strong>自然语言与人体动作</strong>之间双向转换。我结合<strong>隐式推理</strong>与<strong>强化学习</strong>，让模型根据指令规划并生成三维动作，也让它用语言描述动作。我还研究视觉语言动作模型在机器人操作中的应用。`)}</p>
   <p id="nanomuse">${tr(`I’m working on ${nanoMuse} with its creator, ${guangyi}. It’s an open-source personal agent for phones and computers. ${collaborate} if you’d like to collaborate.`,`我目前正与 GitHub 开源项目 ${nanoMuse} 的作者${guangyi}一起推进这款跨设备个人智能体的研发。欢迎${collaborate}。`)}</p>`;
}
function news(){
 const see=(id,name)=>`<button data-open="${id}" aria-haspopup="dialog">${name}</button>`;
 const blade=papers.find(p=>p.id==='blade');
 const entries=[
  ['AAAI 2027', tr(`Our paper ${see('blade','BLADE')} was accepted. ${external(blade.link,'Read the paper')} on ${external(blade.repository,'GitHub')}.`,`${see('blade','BLADE')} 获 AAAI 录用，${external(blade.link,'论文全文')}已在 ${external(blade.repository,'GitHub')} 公开。`)],
  ['ECCV 2026',tr(`We released the ${external(profile.code,'code')} and ${external(profile.checkpoint,'model weights')} for ${see('lact','LaCT-Motion')}.`,`${see('lact','LaCT-Motion')} 已公开${external(profile.code,'源代码')}和${external(profile.checkpoint,'模型权重')}。`)],
  ['IROS 2026',tr(`Our work on robot manipulation, ${see('vla','TS-Mask VLA')}, was accepted.`,`我们的机器人操作研究 ${see('vla','TS-Mask VLA')} 获 IROS 录用。`)],
  [tr('Sep 2025','2025.09'),tr('I started my PhD at Zhejiang University.','我进入浙江大学控制科学与工程学院攻读博士学位。')],
  ['ICASSP 2025',tr(`Our paper ${see('sign','3DSignDiff')} on 3D sign language generation was accepted.`,`我们的三维手语生成论文 ${see('sign','3DSignDiff')} 获 ICASSP 录用。`)]];
 $('news').innerHTML=head(tr('News','近期动态'),`<button id="archive" aria-expanded="${expanded}" aria-controls="updates">${expanded?tr('Show less','收起'):tr('View all','查看全部')}${i('chevron-down',16)}</button>`)+
   `<ul id="updates">${entries.slice(0,expanded?entries.length:3).map(([when,words])=>`<li><span class="when">${when}</span><span>${words}</span></li>`).join('')}</ul>`;
 $('archive').onclick=()=>{expanded=!expanded;news();$('archive').focus({preventScroll:true})};
}
function authors(p){
 return p.authors.map((a,j)=> (a===profile.name?`<b>${a}</b>`:a)+(j<p.equal?'<sup>*</sup>':'')).join(', ');
}
function actions(p,detail=false){
 return `<div class="paper-actions">
  ${external(p.link,i('file-text',16)+(p.linkLabel||tr('Paper','论文')))}
  ${p.repository?external(p.repository,github+'GitHub'):''}
  ${p.openreview&&detail?external(p.openreview,i('arrow-up-right',16)+'OpenReview'):''}
  ${p.code?external(p.code,i('code-xml',16)+tr('Code','代码')):''}
  ${p.weights?external(p.weights,i('boxes',16)+tr('Weights','权重')):''}
  ${p.pdf?external(p.pdf,i('file-down',16)+'PDF'):''}
  ${detail?'':`<button data-open="${p.id}" aria-haspopup="dialog">${i('book-open-text',16)}${tr('Preview','预览')}</button>`}
  <button data-cite="${p.id}" aria-haspopup="dialog">${i('quote',15)}BibTeX</button>
 </div>`;
}
const tag=p=>`<div class="meta"><span class="venue">${p.venue} ${p.year}</span><span>${text(p.topic)}</span></div>`;
const fig=p=>`<img width="440" height="268" loading="lazy" src="assets/figures/${p.id}.svg" alt="${text(p.alt)}">`;
function publications(){
 const filter=`<div class="filters" role="group" aria-label="${tr('Show papers by','论文筛选')}"><button data-first="0" aria-pressed="${!first}">${tr('All','全部')}</button><button data-first="1" aria-pressed="${first}">${tr('First author','第一作者')}</button></div>`;
 $('publications').innerHTML=head(tr('Publications','学术论文'),filter)+papers.filter(p=>!first||p.authors[0]===profile.name).map(p=>
   `<article id="${p.id}" class="publication-card">
     <button data-open="${p.id}" class="figure" aria-haspopup="dialog" aria-label="${tr('Preview ','预览 ')+p.short}">${fig(p)}<span>${i('expand',17)}</span></button>
     <div class="paper-info">${tag(p)}<h3><button lang="en" data-open="${p.id}" aria-haspopup="dialog">${p.title}</button></h3>
       <p class="authors">${authors(p)}</p>${actions(p)}</div>
   </article>`).join('')+`<p class="equal">* ${tr('Equal contribution','共同第一作者')}</p>`;
 document.querySelectorAll('[data-first]').forEach(el=>el.onclick=()=>{first=el.dataset.first==='1';publications();document.querySelector(`[data-first="${+first}"]`).focus({preventScroll:true})});
}
function honorGroup(icon,heading,items){
 const rows=items.map(([year,en,cn])=>{
   const date=zh?year.replace(', ','、'):year;
   return `<li><span>${tr(en,cn)}</span>${date?`<span class="date">${date}</span>`:''}</li>`;
 }).join('');
 return `<div class="honor-group"><h3>${i(icon,19)}${heading}</h3><ul class="honors">${rows}</ul></div>`;
}
function historyBlocks(){
 $('experience').innerHTML=head(tr('Research experience','科研经历'))+
  `<div class="research"><div>
  <div class="date">${tr('May 2026 – Present','2026.05 至今')}</div>
  <h3>${tr('Embodied AI Research Intern','具身智能算法研究实习生')}</h3>
  <div class="company">${tr('IROOTECH Technology · Hangzhou','杭州树根科技 · 杭州')}</div>
  <p>${tr('I fine-tuned Qwen2.5-3B-Instruct to break movement instructions into steps and trained it to represent those steps as a continuous plan. For BLADE, I designed separate rewards for generating motion and describing it.','我微调了 Qwen2.5-3B-Instruct，让它将动作指令拆解为步骤，并通过课程学习把这些步骤压缩成连续的隐式计划。在 BLADE 中，我为动作生成与动作描述分别设计了奖励。')}</p></div>
  <img width="1122" height="1402" src="assets/study.webp" loading="lazy" alt="${tr('Illustration of a robotics desk overlooking West Lake','西湖畔的机器人研究工作台插画')}"></div>
  <h3 class="second-role">${tr('Embodied perception and autonomous execution','具身感知与自主执行')}</h3>
  <p>${tr('As a core member of a national research project on intelligent manufacturing and robotics, I help test how perception, planning and control work together in precision assembly.','作为智能制造系统和机器人国家科技重大专项的课题骨干，我参与高精度装调中的具身感知与自主执行研究，开展感知、规划和控制的闭环验证。')}</p>
  <h3 class="second-role grant" id="compute-grant">${external(text(computeGrant.href),text(computeGrant.title)+i('arrow-up-right',17))}</h3>
  <div class="education">${head(tr('Education','教育经历'))}
  ${schools.map(s=>`<div class="edu"><span class="date">${s[0]}</span><div><h3>${tr(s[1],s[2])}</h3><p>${tr(s[3],s[4])}</p><small>${tr(s[5],s[6])}</small></div></div>`).join('')}</div>`;
 $('awards').innerHTML=head(tr('Awards & honors','荣誉与奖励'))+
  `${honorGroup('award',tr('Competitions','竞赛获奖'),competitions)}
  ${honorGroup('graduation-cap',tr('Academic honors & funding','学业荣誉与资助'),honors)}
  <div class="patents">${head(tr('Patents','专利'))}
  <p>${tr('Fuzzy PID control for precision fertilization','基于模糊 PID 控制的精确施肥方法与系统')}</p>
  <div>${external('https://patents.google.com/patent/CN112083740B/zh',tr('Method','发明专利')+' · CN112083740B '+i('arrow-up-right',14))}${external('https://patents.google.com/patent/CN213462964U/zh',tr('System','实用新型')+' · CN213462964U '+i('arrow-up-right',14))}</div></div>`;
 $('footer').innerHTML=`<span>© ${new Date().getFullYear()} ${tr(profile.name,profile.chinese)}</span><a href="mailto:${profile.email}">${profile.email}</a><span>${tr('Adapted from','设计参考')} ${external('https://github.com/Anleeno/anleeno-academic','Anleeno Academic')}</span>`;
}
const dlg=$('preview');
let opener;
function bibtex(p){
 const names=p.authors.map(a=>{const words=a.split(' ');return words.pop()+', '+words.join(' ')}).join(' and ');
 const fields={title:'{'+p.title+'}',author:names,booktitle:p.conference,year:p.year};
 if(p.doi)fields.doi=p.doi;
 if(p.accepted)fields.note='Accepted';
 fields.url=p.repository||p.link;
 return `@inproceedings{${p.key},\n${Object.entries(fields).map(([k,v])=>`  ${k} = {${v}}`).join(',\n')}\n}`;
}
function preview(id,cite=false){
 const p=papers.find(p=>p.id===id);
 if(!p)return;
 const group=papers.filter(p=>!first||p.authors[0]===profile.name||p.id===id);
 const n=group.indexOf(p);
 if(!dlg.open)opener=document.activeElement;
 const prev=group[(n+group.length-1)%group.length], next=group[(n+1)%group.length];
 dlg.innerHTML=`<div class="dialog-sheet">
  <div class="paper-top"><div>${cite?'BibTeX':tr('Paper preview','论文预览')}</div><button id="close" aria-label="${tr('Close','关闭')}">${i('x',21)}</button></div>
  <div class="dialog-text">${tag(p)}
    <h2 id="paper-title" lang="en">${p.title}</h2><p class="authors">${authors(p)}${p.equal?' <br>* '+tr('Equal contribution','共同第一作者'):''}</p>
    ${cite?`<textarea id="source" lang="en" readonly aria-label="BibTeX" spellcheck="false"></textarea>
      <div class="cite-actions"><button class="back" data-open="${p.id}">${i('book-open-text',16)} ${tr('Preview','论文预览')}</button>
      <button id="copy" aria-live="polite">${i('copy',16)}${tr('Copy BibTeX','复制 BibTeX')}</button></div>`:
      `${actions(p,true)}<div class="summary"><figure>${fig(p)}<figcaption>${tr('Concept illustration','研究示意图')}</figcaption></figure>
       <h3>${text(p.question)}</h3><p>${text(p.method)}</p><p>${text(p.result)}</p></div>
       ${p.bars?`<div class="chart" role="group"><strong>${text(p.metric)}</strong>${p.bars.map(([en,cn,value,label])=>`<div class="bar-row"><span>${tr(en,cn)}</span><span class="track"><span style="width:${value}%"></span></span><b>${label||value}</b></div>`).join('')}</div>`:''}
       <div class="dial-foot"><button data-open="${prev.id}">${i('chevron-left',16)}${prev.short}</button><span>${n+1} / ${group.length}</span><button data-open="${next.id}">${next.short}${i('chevron-right',16)}</button></div>`}
  </div></div>`;
 if(cite){
   const source=$('source'),button=$('copy');
   source.value=bibtex(p);
   button.onclick=async()=>{
     let ok=false;
     try{await navigator.clipboard.writeText(source.value);ok=true}catch{
       source.focus();source.select();try{ok=document.execCommand('copy')}catch{}
     }
     button.innerHTML=ok?i('check',16)+tr('Copied','已复制'):tr('Copy selected text manually','请手动复制选中的内容');
   };
 }
 $('close').onclick=()=>dlg.close();
 if(!dlg.open){root.classList.add('modal-open');dlg.showModal()}
 dlg.scrollTop=0;
 $('close').focus({preventScroll:true});
}
dlg.addEventListener('close',()=>{root.classList.remove('modal-open');if(opener?.isConnected)opener.focus({preventScroll:true});dlg.innerHTML=''});
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-open],[data-cite]');
 if(trigger)preview(trigger.dataset.cite||trigger.dataset.open,!!trigger.dataset.cite);
 if(e.target===dlg)dlg.close();
 if(!e.composedPath().includes($('menu'))&&$('nav').classList.contains('open'))menu(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('menu').focus()}
 if(dlg.open&&!$('source')){
  if(e.key==='ArrowLeft')dlg.querySelector('.dial-foot button:first-child').click();
  if(e.key==='ArrowRight')dlg.querySelector('.dial-foot button:last-child').click();
 }
});
function active(){
 let current='about';
 for(const [id] of sections)if($(id).getBoundingClientRect().top<=Math.min(200,innerHeight*.3))current=id;
 if(window.scrollY+innerHeight>=root.scrollHeight-4)current='awards';
 $('nav').querySelectorAll('a').forEach(a=>{if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 $('up').classList.toggle('visible',scrollY>500);
}
function render(){
 root.lang=zh?'zh-CN':'en';
 document.title=tr('Ronghao Yu · 虞镕浩 | Zhejiang University','虞镕浩 · Ronghao Yu | 浙江大学');
 header();about();news();publications();historyBlocks();active();
}
$('lang').onclick=()=>{
  const current=$('nav').querySelector('[aria-current]').hash.slice(1);
  const y=$(current).getBoundingClientRect().top;
  zh=!zh;settings.language=zh?'zh':'en';save();render();
  if(location.search.includes('lang='))try{const u=new URL(location.href);u.searchParams.set('lang',settings.language);history.replaceState(null,'',u)}catch{}
  if(scrollY>50)window.scrollBy({top:$(current).getBoundingClientRect().top-y,behavior:'instant'});
};
$('theme').onclick=()=>{settings.theme=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=settings.theme;save();themeButton()};
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
function home(){window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
document.addEventListener('click', e=>{if(e.target.closest('a[href="#about"]')){e.preventDefault();home();try{history.replaceState(null,'','#about')}catch{};$('about').focus({preventScroll:true})}});
window.addEventListener('scroll',active,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>900)menu(false);active()});
render();
if(location.hash==='#about')home();
else if(location.hash&&$(location.hash.slice(1)))requestAnimationFrame(()=>$(location.hash.slice(1)).scrollIntoView({behavior:'instant'}));
