/* NT Creative Studios — stable interaction and navigation layer */
(() => {
 'use strict';
 const app=document.getElementById('app');
 if(!app)return;
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fine=window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches;
 const path='/' + location.pathname.split('/').filter(Boolean).join('/');
 const make=(tag,cls,html)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n;};
 const profiles={
 'fieldlink':{type:'CONCEPT / STRATEGIC PROPOSAL',intro:'A proposed bridge between agricultural challenges and practical digital and engineering collaboration.',blocks:[['The opportunity','Explore how field information, sensors and engineering knowledge could support better agricultural decisions.'],['The concept','FIELDLINK brings farmers, field data, sensor systems, engineering and pilot-project thinking into one proposed framework.'],['Collaboration lens','The work explored Ethiopia–Russia agricultural technology cooperation and the value of measurable pilot projects.'],['Current stage','A concept and strategy presentation—not a deployed platform, verified partnership or completed agricultural intervention.']],tags:['Agriculture','Field data','Sensors','Engineering','Ethiopia–Russia']},
 'harambee-campus-connect':{type:'DIGITAL PRODUCT CONCEPT / PROTOTYPE EXPLORATION',intro:'A connected campus experience bringing student information, activities and services into a proposed digital home.',blocks:[['The need','Students need a clearer way to discover campus information, clubs, activities and opportunities.'],['Product vision','The concept combines announcements, events, student clubs, a directory, lost-and-found and an AI assistant.'],['Prototype exploration','Development was explored with a practical focus on Android-friendly tools and a working prototype path.'],['Current stage','A concept and prototype exploration—not a launched or officially adopted university platform.']],tags:['Campus platform','Student experience','Mobile-first','AI assistant','Community']},
 'wheat-disease-protection-system':{type:'ACADEMIC ENGINEERING / FEASIBILITY CONCEPT',intro:'An Arduino-based monitoring and protection concept for wheat cultivation across five monitoring zones.',blocks:[['System concept','Five zones of 10 hectares each, for a proposed protected area of 50 hectares.'],['Monitoring','The plan uses five humidity sensors and five temperature sensors to monitor field conditions.'],['Response concept','Automatic fungicide spraying and ventilation were included in the proposed system design.'],['Economic analysis','Equipment costs, additional production, extra income and payback period were considered using illustrative RUB planning estimates—not supplier quotations or verified farm results.']],tags:['Arduino','Wheat','Sensors','Automation','50 hectares']},
 'eldana-supermarket-ict-security':{type:'EDUCATIONAL FIELD INVESTIGATION / REPORT',intro:'A practical ICT security assessment built around observations and facts supplied from a supermarket field investigation.',blocks:[['Observed environment','The field notes recorded one computer or POS terminal and the presence of CCTV.'],['Power continuity','A generator was reported as available.'],['Backup practice','External backups were described as being performed only when necessary; backup storage location was unknown.'],['Evidence discipline','Employee account practices and some backup details were not confirmed. The report keeps unknowns explicit rather than inventing controls or incidents.']],tags:['ICT security','Field investigation','CCTV','Backups','Risk awareness']},
 'harambee-university-campaigns':{type:'INSTITUTIONAL PLANNING / COMMUNICATION PROPOSALS',intro:'A collection of student-engagement and university communication planning work.',blocks:[['Student clubs','Digital Marketing Club planning included membership reporting and proposed collaborations with other Harambee clubs.'],['Events','Planning concepts included Culture Day, Innovation Week and creative technology presentations.'],['Promotion','A strategic marketing and sales promotion proposal explored promotion of Harambee-owned real estate, hotels, business rooms and halls.'],['Current stage','Planning documents and proposals—not proof that every proposed event or campaign was executed.']],tags:['Student engagement','Event concepts','Marketing','University communication','Proposals']}
 };
 // Add a universal, clearly labelled action dock to every route.
 if(!document.querySelector('.nt-action-dock')){
  const dock=make('nav','nt-action-dock');
  dock.setAttribute('aria-label','Quick actions');
  dock.innerHTML='<a class="primary" href="/project-brief/" aria-label="Start a project inquiry"><span class="dock-icon" aria-hidden="true">↗</span><span class="dock-label">START A PROJECT</span></a><a href="https://wa.me/251922753649" target="_blank" rel="noopener noreferrer" aria-label="Contact NT Creative Studios on WhatsApp"><span class="dock-icon" aria-hidden="true">◉</span><span class="dock-label">WHATSAPP</span></a>';
  document.body.append(dock);
 }
 // Breadcrumbs clarify location and create a reliable route back.
 const pagehero=app.querySelector('.pagehero');
 if(pagehero&&!pagehero.querySelector('.nt-page-path')){
  const wrap=pagehero.querySelector('.wrap');
  if(wrap){const crumb=make('div','nt-page-path','<a href="/">NT / HOME</a><span aria-hidden="true">/</span><span>'+path.split('/').filter(Boolean).join(' / ').replaceAll('-',' ')+'</span>');wrap.prepend(crumb);}
 }
 // Add an animated orbit illustration to hero pages, without canvas or external libraries.
 const hero=app.querySelector('.hero');
 if(hero&&!hero.querySelector('.nt-hero-orbit')&&!reduced){const orbit=make('div','nt-hero-orbit','<i></i>');orbit.setAttribute('aria-hidden','true');hero.append(orbit);}
 // Detailed project stories only on known project routes.
 if(path.startsWith('/work/')){
  const slug=path.split('/')[2],p=profiles[slug];
  if(p){
   const section=make('section','section project-deep-dive','<div class="wrap"><div class="kicker">PROJECT NOTES / '+p.type+'</div><h2 class="h2">Beyond the title.<br><span class="accent">Into the thinking.</span></h2><p class="lead">'+p.intro+'</p><div class="deep-grid">'+p.blocks.map((b,i)=>'<article class="deep-card"><span>0'+(i+1)+'</span><h3>'+b[0]+'</h3><p>'+b[1]+'</p></article>').join('')+'</div><div class="tag-row">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div><a class="btn primary" href="/project-brief/">DISCUSS A RELATED PROJECT ↗</a><p class="note">This profile is based on project context discussed with the founder. Original artwork, final deliverables, credits and publication permissions will be added only when confirmed.</p></div>');
   app.append(section);
  }
  const framework=make('section','section','<div class="wrap"><div class="kicker">CASE STUDY STANDARD</div><h2 class="h2">Show the thinking.<br><span class="accent">Prove the outcome.</span></h2><div class="grid3 case-framework">'+[['01','Context','The organization, audience and situation.'],['02','Challenge','The specific problem or opportunity.'],['03','Direction','The strategic and creative choices.'],['04','Execution','The approved work and deliverables.'],['05','Outcome','Only results that can be verified.'],['06','Credits','The people, partners and permissions.']].map(x=>'<article class="tile"><small class="kicker">'+x[0]+'</small><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>').join('')+'</div></div>');
  app.append(framework);
 }
 // Interactive capability builder, with a meaningful hand-off to the project brief.
 if(path.startsWith('/services/')){
  const panel=make('section','section capability-lab','<div class="wrap"><div class="kicker">CAPABILITY LAB / BUILD YOUR MIX</div><h2 class="h2">Connect the right<br><span class="accent">creative disciplines.</span></h2><p class="muted">Select what your project needs. Your selection will be carried into the project inquiry.</p><div class="cap-options">'+['Strategy','Identity','Content','Campaigns','Website','Motion'].map((v,i)=>'<button type="button" class="cap-chip" aria-pressed="false" data-cap="'+v+'"><span>0'+(i+1)+'</span>'+v+'</button>').join('')+'</div><div class="cap-result" aria-live="polite">Choose capabilities to build a connected project scope.</div><a class="btn primary" id="capBriefLink" href="/project-brief/">CONTINUE TO PROJECT BRIEF ↗</a></div>');
  app.append(panel);
  const update=()=>{const selected=[...panel.querySelectorAll('.cap-chip[aria-pressed="true"]')].map(b=>b.dataset.cap);panel.querySelector('.cap-result').textContent=selected.length?selected.join(' + ')+' — a connected scope to discuss with the studio.':'Choose capabilities to build a connected project scope.';panel.querySelector('#capBriefLink').href='/project-brief/?services='+encodeURIComponent(selected.join(', '));};
  panel.querySelectorAll('.cap-chip').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.classList.toggle('selected',on);update();}));
 }
 // Prefill project inquiry when arriving from a package or capability choice.
 if(path==='/project-brief'){
  const params=new URLSearchParams(location.search),service=params.get('services'),pack=params.get('package');
  const form=app.querySelector('#briefForm');
  if(form){
   if(pack){const select=form.querySelector('[name="package"]');if(select){const match=[...select.options].find(o=>o.value.toLowerCase()===pack.toLowerCase()||o.text.toLowerCase()===pack.toLowerCase());if(match)select.value=match.value;}}
   if(service){const notes=form.querySelector('[name="notes"]');if(notes)notes.value='Interested capabilities: '+service;const chosen=service.split(',').map(x=>x.trim().toLowerCase());form.querySelectorAll('[name="services"]').forEach(box=>{const v=box.value.toLowerCase();if(chosen.some(x=>x===v||v.includes(x)||x.includes(v)))box.checked=true;});}
   if(!form.querySelector('.form-consent')){const p=make('p','form-consent','When you submit, WhatsApp opens with a prepared message. Review it before sending. This website does not store the inquiry.');form.append(p);}
  }
 }
 // Service filters and search results are built by app.js; make keyboard and state feedback explicit.
 document.querySelectorAll('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed',String(b.classList.contains('active')));b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});});
 // Mobile navigation: one state, correct expanded label, Escape support.
 const menu=document.getElementById('menu'),links=document.getElementById('links');
 if(menu&&links){
  menu.setAttribute('aria-controls','links');menu.setAttribute('aria-expanded',String(links.classList.contains('open')));menu.setAttribute('aria-label','Toggle navigation');
  menu.addEventListener('click',()=>{const open=links.classList.contains('open');menu.setAttribute('aria-expanded',String(open));});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
 }
 // Add meaningful focus states and subtle scroll reveals. Content stays visible if JS/observer is unavailable.
 const revealTargets=[...app.querySelectorAll('.section,.pagehero,.project,.tile,.card,.step,.deep-card')];
 if(!reduced&&'IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  revealTargets.forEach((node,i)=>{node.classList.add('motion-ready');node.style.setProperty('--motion-delay',Math.min(i%5,4)*55+'ms');observer.observe(node);});
 }else revealTargets.forEach(node=>node.classList.add('is-visible'));
 // Scroll progress indicator.
 if(!document.querySelector('.scroll-progress')){
  const bar=make('div','scroll-progress');bar.setAttribute('aria-hidden','true');document.body.append(bar);
  const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;bar.style.transform='scaleX('+(max>0?window.scrollY/max:0)+')';};
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});update();
 }
 // Gentle card tilt only on fine pointers; no layout shifts on touch devices.
 if(fine&&!reduced){
  app.querySelectorAll('.project,.tile.package').forEach(card=>{
   card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(900px) rotateY('+(x*2)+'deg) rotateX('+(-y*2)+'deg) translateY(-2px)';});
   card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });
 }
})();