/* NT Creative Studios — interactive studio layer */
(() => {
  const app = document.getElementById('app');
  if (!app) return;
  const path = location.pathname.replace(/\/$/, '') || '/';
  const wrap = (html) => { const el=document.createElement('div'); el.innerHTML=html; return el.firstElementChild; };
  const additions = {
    '/about': ['The studio in practice','We bring creative disciplines together around one practical goal: make a brand easier to recognize, understand and choose.','Our work moves between identity systems, communication, content and digital experiences. The exact team, production capacity and delivery schedule are confirmed for each brief.',['Independent creative direction','Audience-first thinking','Clear project scope','Collaborative refinement']],
    '/services': ['One studio. Connected capabilities.','Choose a starting point. We can also combine disciplines when the project needs a joined-up solution.','Every engagement begins with a short discovery conversation and a written scope so both sides understand what is being created.',['Brand identity','Digital communication','Visual production','Digital experiences']],
    '/work': ['How to read this portfolio','We distinguish finished work, references, concepts and prototypes instead of presenting every idea as a completed client delivery.','As approved artwork and project details become available, each profile can grow into a complete case study with context, process and deliverables.',['Verified artwork','Clear project role','Approved publication','Honest outcomes']],
    '/journal': ['A working notebook for better creative decisions','The journal explores useful ideas from design, marketing, technology and communication.','New articles will be added as original studio perspectives are prepared and reviewed.',['Brand thinking','Design systems','Digital growth','Creative technology']],
    '/contact': ['What happens after you reach out?','We review your message, clarify the goal and identify the most useful next step.','A first conversation is for understanding the opportunity. A formal project begins only after scope, timing, fees and terms are agreed in writing.',['Initial conversation','Scope discussion','Written proposal','Project kickoff']],
    '/project-brief': ['Before you send your brief','A few thoughtful details help us understand what you need and how to respond.','Avoid sharing passwords, payment-card details or confidential personal information in this form. Your inquiry is handed to WhatsApp; this static site does not store it.',['Your objective','Your audience','What you need','Your ideal timing']],
    '/pricing': ['What shapes a quotation?','A fair quote is based on the work required—not just the name of a service.','We confirm deliverables, complexity, production needs, review rounds, schedule and any third-party costs before pricing is finalized.',['Scope and deliverables','Creative complexity','Timeline and urgency','Production and licensing']],
    '/process': ['A process built around clarity','You will know what is being decided, what is being produced and what is needed from each side.','Review rounds, approval points, ownership and handover requirements are written into the agreed project scope.',['Brief and discovery','Direction approval','Production and review','Final handover']],
    '/faq': ['Still have a question?','If your situation is unusual or your project crosses several disciplines, send a short inquiry and we can clarify the best route.','We prefer clear expectations before a project begins.',['Project fit','Timing','Budget','Deliverables']]
  };
  const entry=additions[path];
  if(entry){
    const section=wrap('<section class="section detail-band reveal"><div class="wrap detail-band-grid"><div><div class="kicker">THE NT WAY / '+String(Object.keys(additions).indexOf(path)+1).padStart(2,'0')+'</div><h2 class="h2">'+entry[0]+'</h2><p class="lead">'+entry[1]+'</p><p class="muted">'+entry[2]+'</p></div><div class="detail-points">'+entry[3].map((x,i)=>'<div class="detail-point"><span>0'+(i+1)+'</span><b>'+x+'</b><i>↗</i></div>').join('')+'</div></div></section>');
    const cta=app.querySelector('.band') || app.querySelector('.section:last-child');
    if(cta && path!=='/work' && path!=='/journal') cta.before(section); else app.append(section);
  }
  if(path.startsWith('/services/')){
    const panel=wrap('<section class="section capability-lab reveal"><div class="wrap"><div class="kicker">CAPABILITY LAB / BUILD A COMBINATION</div><h2 class="h2">Good ideas rarely live<br>in just one discipline.</h2><p class="muted">Select the capabilities that may support your project. This is a planning aid, not a quote.</p><div class="cap-options">'+['Strategy','Identity','Content','Campaigns','Website','Motion'].map((x,i)=>'<button type="button" class="cap-chip" aria-pressed="false"><span>0'+(i+1)+'</span>'+x+'</button>').join('')+'</div><div class="cap-result" aria-live="polite">Choose one or more capabilities to see how disciplines can connect.</div></div></section>');
    app.append(panel);
    panel.querySelectorAll('.cap-chip').forEach(b=>b.addEventListener('click',()=>{const on=b.classList.toggle('selected');b.setAttribute('aria-pressed',String(on));const selected=[...panel.querySelectorAll('.cap-chip.selected')].map(x=>x.textContent.trim().replace(/^0\d/,'').trim());panel.querySelector('.cap-result').textContent=selected.length?selected.join(' + ')+' — a connected scope to discuss in your project brief.':'Choose one or more capabilities to see how disciplines can connect.';}));
  }
  if(path.startsWith('/work/')){
    const panel=wrap('<section class="section reveal"><div class="wrap"><div class="kicker">CASE STUDY FRAMEWORK</div><h2 class="h2">The details that make<br>a project story useful.</h2><div class="grid3 case-framework">'+[['01','Context','The organization, audience and situation.'],['02','Challenge','The specific problem or opportunity.'],['03','Direction','The strategic and creative choices.'],['04','Execution','The approved work and deliverables.'],['05','Outcome','Only results that can be verified.'],['06','Credits','The people, partners and permissions.']].map(x=>'<article class="tile"><small class="kicker">'+x[0]+'</small><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>').join('')+'</div></div></section>');
    app.append(panel);
  }
  if(path==='/project-brief'){
    const form=app.querySelector('#briefForm');
    if(form){const notice=wrap('<p class="form-consent">By continuing, you choose to open WhatsApp and share the details you entered with NT Creative Studios. Please review your message before sending.</p>');form.append(notice);}
  }
  // Scroll progress and subtle pointer ambience.
  const progress=document.createElement('div'); progress.className='scroll-progress'; progress.setAttribute('aria-hidden','true'); document.body.append(progress);
  const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(max>0?scrollY/max:0)+')';};
  addEventListener('scroll',update,{passive:true}); update();
  const glow=document.createElement('div'); glow.className='pointer-aura'; glow.setAttribute('aria-hidden','true'); document.body.append(glow);
  if(matchMedia('(pointer:fine)').matches) addEventListener('pointermove',e=>{glow.style.setProperty('--px',e.clientX+'px');glow.style.setProperty('--py',e.clientY+'px');},{passive:true});
  // Reveal content as it enters view; visible by default if observer is unavailable.
  const revealTargets=[...app.querySelectorAll('.section,.pagehero,.project,.tile,.card,.step')];
  revealTargets.forEach(el=>el.classList.add('motion-ready'));
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
    revealTargets.forEach(el=>observer.observe(el));
  } else revealTargets.forEach(el=>el.classList.add('is-visible'));
  // Small hover depth, disabled on touch and reduced-motion devices.
  if(matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
    app.querySelectorAll('.project,.tile.package').forEach(card=>{
      card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(850px) rotateY('+(x*3)+'deg) rotateX('+(-y*3)+'deg) translateY(-3px)';});
      card.addEventListener('pointerleave',()=>card.style.transform='');
    });
  }
  // Accessible menu state.
  const menu=document.getElementById('menu'),links=document.getElementById('links');
  if(menu&&links){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Toggle navigation');menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(links.classList.contains('open'))));}
  // Make external destinations explicit.
  document.querySelectorAll('a[href^="https://"]').forEach(a=>{if(!a.hasAttribute('target')){a.target='_blank';a.rel='noopener noreferrer';}});
})();