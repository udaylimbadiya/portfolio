'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const cfg=window.PORTFOLIO;
const root=document.documentElement;
const themeButton=$('#theme');
function applyTheme(theme,save=true){
  root.dataset.theme=theme;
  $('#theme-icon').textContent=theme==='dark'?'☀':'☾';
  themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');
  themeButton.title=themeButton.getAttribute('aria-label');
  updateThemeColor();
  if(save)try{localStorage.setItem('uday-theme',theme)}catch(e){}
}
const header=$('#header'), heroEl=$('#home'), scrollTopBtn=$('#scroll-top');
function updateThemeColor(){
  const meta=document.querySelector('meta[name=theme-color]');
  if(!meta)return;
  const dark=root.dataset.theme==='dark';
  const overHero=header&&!header.classList.contains('scrolled');
  meta.content=overHero?'#9c9ca0':(dark?'#171918':'#f5f4f1');
}
function updateHeaderState(){
  if(!header)return;
  const forceSolid=!$('#project-view').hidden;
  const heroHeight=heroEl?heroEl.offsetHeight:window.innerHeight;
  const scrolled=forceSolid||window.scrollY>Math.max(80,heroHeight-90);
  header.classList.toggle('scrolled',scrolled);
  if(scrollTopBtn)scrollTopBtn.classList.toggle('show',!forceSolid&&window.scrollY>heroHeight*0.45);
  updateThemeColor();
}
if(scrollTopBtn){
  scrollTopBtn.addEventListener('click',()=>{
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
    window.scrollTo({top:0,behavior:'smooth'});
    setActive('home');
  });
}
applyTheme(root.dataset.theme==='dark'?'dark':'light',false);
themeButton.addEventListener('click',()=>applyTheme(root.dataset.theme==='dark'?'light':'dark'));
const media=matchMedia('(prefers-color-scheme: dark)');
media.addEventListener('change',e=>{try{if(!localStorage.getItem('uday-theme'))applyTheme(e.matches?'dark':'light',false)}catch{}});
const menu=$('#menu'), nav=$('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');menu.textContent='×'}});
window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
$$('#nav a').forEach(a=>a.addEventListener('click',closeMenu));

function initShots(container=document){
  $$('.shot:not([data-ready])',container).forEach(el=>{
    const [x,y,w,h]=el.dataset.crop.split(',').map(Number),[iw,ih]=el.dataset.size.split(',').map(Number);
    el.style.aspectRatio=w+'/'+h;
    const im=document.createElement('img');
    im.src='assets/'+el.dataset.image;
    im.alt='';im.decoding='async';
    if(!el.closest('.hero'))im.loading='lazy';
    im.style.width=iw/w*100+'%';
    im.style.height=ih/h*100+'%';
    im.style.left=-x/w*100+'%';
    im.style.top=-y/h*100+'%';
    el.append(im);el.dataset.ready='true';
  })
}
initShots();
$$('[data-email]').forEach(a=>{a.href='mailto:'+cfg.email;if(a.textContent.includes('@'))a.textContent=cfg.email});
$$('[data-social]').forEach(a=>{
  const key=a.dataset.social, url=cfg[key];
  if(url){
    a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  }else{
    const label=a.getAttribute('aria-label')||key;
    a.href='#contact';
    a.title='Add your '+label+' URL in config.js';
    a.addEventListener('click',e=>{
      e.preventDefault();
      const note=$('#form-note');
      if(note)note.textContent=label+' link not yet added. Add it in config.js or use the email form.';
    });
  }
});
$('#year').textContent=new Date().getFullYear();
$('#contact-form').addEventListener('submit',e=>{
  e.preventDefault();const fd=new FormData(e.target);
  const subject='Portfolio inquiry from '+fd.get('name');
  const body='Name: '+fd.get('name')+'\nEmail: '+fd.get('email')+'\n\n'+fd.get('message');
  $('#form-note').textContent='Email draft requested. Review and send it in your email app.';
  window.location.href='mailto:'+cfg.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});

const projectData={
  velorr:{
    title:'VELORR', subtitle:'Premium Perfume E-commerce Website',
    intro:'A modern and elegant fragrance storefront with a clean interface, smooth navigation and responsive design.',
    stack:['HTML','CSS','JavaScript','Firebase'],role:'Frontend Development, UI Design',duration:'2026',
    features:['Product catalogue & details','Shopping bag & wishlist','Firebase authentication','Responsive design','Smooth navigation','Fragrance collections'],
    image:'velorr.webp',size:'1670,942',crop:'730,108,880,455',
    previews:[['Homepage','691,770,223,140'],['Product Details','922,770,223,140'],['Gift Edit','1153,770,222,140'],['Shopping Bag','1382,770,231,140']]
  },
  quickbook:{
    title:'QuickBook',subtitle:'Income & Expense Manager · Concept',
    intro:'A bookkeeping web application concept for managing income, expenses and reports with a clean and simple interface.',
    stack:['HTML','CSS','JavaScript'],role:'Frontend, Logic & UI concept',duration:'Concept preview',
    features:['Add, edit and delete transactions','Income & expense tracking','Category management','Monthly reports & statistics','Responsive UI','Browser local storage'],
    image:'quickbook.webp',size:'1671,941',crop:'720,110,883,451',
    previews:[['Dashboard','760,778,269,130'],['Transactions','1045,778,270,130'],['Reports','1330,778,282,130']]
  },
  bmw:{
    title:'BMW Landing Page',subtitle:'Automotive Website Concept',
    intro:'A modern and responsive automotive landing page concept inspired by BMW’s design language, with a clean UI and smooth interactions.',
    stack:['HTML','CSS','JavaScript'],role:'Frontend Development, UI Design',duration:'2026',
    features:['Modern automotive UI','Responsive across devices','Smooth scroll & animations','Hero section with branding','Car showcase and highlights','Clean and minimal layout'],
    image:'bmw.webp',size:'1671,941',crop:'685,108,910,460',
    previews:[['Homepage','754,780,276,132'],['Models','1045,780,275,132'],['Innovation','1336,780,275,132']]
  },
  posesync:{
    title:'PoseSync',subtitle:'Pose Suggestion Camera App',
    intro:'A mobile app concept that helps people discover photo poses by category and prepare for a more confident photo session.',
    stack:['Kotlin','Jetpack Compose','Firebase'],role:'Mobile App Development & UI Design',duration:'In development',
    features:['Pose suggestions','Category browsing','Mobile-first camera experience','Clean and intuitive interface'],
    image:'work.webp',size:'1672,941',crop:'1159,559,458,207',
    previews:[['App concept','1159,559,458,207']]
  }
};
const shot=(image,crop,size,alt)=>'<div class="shot" data-image="'+image+'" data-crop="'+crop+'" data-size="'+size+'" role="img" aria-label="'+alt+'"></div>';
const projectContent=$('#project-content'),projectView=$('#project-view'),main=$('#main');
const imageDialog=$('#image-dialog');
function openPreview(p,label,crop){$('#expanded-image').innerHTML=shot(p.image,crop,p.size,label);initShots(imageDialog);imageDialog.showModal()}
function displayProject(id){
  const p=projectData[id],links=cfg.projects[id]||{};
  if(!p)return false;
  const actions=[links.live?'<a class="button primary" target="_blank" rel="noopener" href="'+links.live+'">Live Demo ↗</a>':'',links.source?'<a class="button outline" target="_blank" rel="noopener" href="'+links.source+'">Source Code ↗</a>':''].filter(Boolean).join('');
  projectContent.innerHTML='<div class="project-hero"><div><span class="project-kicker">Project</span><h1>'+p.title+'</h1><h2>'+p.subtitle+'</h2><p>'+p.intro+'</p><div class="actions">'+(actions||'<span class="unavailable">Project links not yet added.</span>')+'</div></div><div class="project-showcase">'+shot(p.image,p.crop,p.size,p.title+' preview')+'</div></div><div class="project-meta"><div><h3>Tech Stack</h3><div class="tags">'+p.stack.map(s=>'<span>'+s+'</span>').join('')+'</div></div><div><h3>My Role</h3><p>'+p.role+'</p></div><div><h3>Status / Duration</h3><p>'+p.duration+'</p></div></div><div class="project-bottom"><div class="features"><h3>Key Features</h3><ul class="checks">'+p.features.map(s=>'<li>'+s+'</li>').join('')+'</ul></div><div class="previews"><h3>Design previews</h3><div class="gallery">'+p.previews.map(([label,crop],i)=>'<button data-preview="'+i+'" aria-label="Enlarge '+label+'">'+shot(p.image,crop,p.size,label)+'<span>'+label+'</span></button>').join('')+'</div></div></div>';
  initShots(projectContent);
  $$('[data-preview]',projectContent).forEach(b=>b.addEventListener('click',()=>{const [label,crop]=p.previews[Number(b.dataset.preview)];openPreview(p,label,crop)}));
  main.hidden=true;projectView.hidden=false;document.title=p.title+' — Uday Limbadiya';window.scrollTo({top:0,behavior:'instant'});setActive('work');updateHeaderState();return true
}
const ptOverlay=$('#page-transition'), ptLabel=$('#pt-label');
const sectionLabels={home:'Home',about:'About',work:'Work',certificates:'Certificates',resume:'Resume',contact:'Contact'};
let ptTimerA=0, ptTimerB=0;
function runPageTransition(label, swapFn){
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!ptOverlay||!ptLabel||reduceMotion){swapFn();return}
  clearTimeout(ptTimerA);clearTimeout(ptTimerB);
  ptOverlay.classList.remove('is-entering','is-leaving');
  ptLabel.textContent=label;
  // Force reflow so transform resets cleanly to bottom before entering
  void ptOverlay.offsetHeight;
  ptOverlay.classList.add('is-entering');
  ptTimerA=setTimeout(()=>{
    swapFn();
    ptTimerB=setTimeout(()=>{
      ptOverlay.classList.remove('is-entering');
      ptOverlay.classList.add('is-leaving');
      ptTimerA=setTimeout(()=>{
        ptOverlay.classList.remove('is-leaving');
      },520);
    },260);
  },470);
}
function setActive(id){$$('#nav a').forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function navigate(isInitial=false){
  const hash=location.hash.slice(1)||'home';
  const wasProject=!projectView.hidden;
  const isProject=hash.startsWith('project/')&&Boolean(projectData[hash.split('/')[1]]);
  if(isInitial){
    if(isProject){displayProject(hash.split('/')[1]);return}
    main.hidden=false;projectView.hidden=true;document.title='Uday Limbadiya — Web & App Developer';
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
    window.scrollTo({top:0,behavior:'instant'});
    setActive('home');
    updateHeaderState();
    return;
  }
  if(isProject){
    const id=hash.split('/')[1];
    runPageTransition(projectData[id].title,()=>displayProject(id));
    return;
  }
  const destination=document.getElementById(hash)||$('#home');
  if(wasProject){
    const label=sectionLabels[destination.id]||'Work';
    runPageTransition(label,()=>{
      main.hidden=false;projectView.hidden=true;document.title='Uday Limbadiya — Web & App Developer';
      destination.scrollIntoView({behavior:'instant'});
      setActive(destination.id);
      updateHeaderState();
    });
    return;
  }
  main.hidden=false;projectView.hidden=true;document.title='Uday Limbadiya — Web & App Developer';
  if(location.hash)requestAnimationFrame(()=>destination.scrollIntoView({behavior:'smooth'}));
  setActive(destination.id);
  updateHeaderState();
}
if('scrollRestoration'in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>navigate(false));
navigate(true);
window.addEventListener('scroll',updateHeaderState,{passive:true});
window.addEventListener('resize',updateHeaderState,{passive:true});

// Dennis Snellenberg–style scroll-reactive continuous marquee name + subtle portrait parallax
(function initHeroMotion(){
  const track=$('#hero-marquee-track');
  const photo=$('.hero-photo');
  if(!track)return;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let xPercent=0;
  let direction=-1; // -1 scrolls left initially, flips smoothly with scroll direction
  let velocity=0;
  let lastScrollY=window.scrollY;
  let lastTime=performance.now();

  window.addEventListener('scroll',()=>{
    const y=window.scrollY;
    const dy=y-lastScrollY;
    if(dy!==0){
      direction=dy>0?-1:1;
      velocity=Math.max(-6,Math.min(6,velocity+dy*-0.035));
    }
    lastScrollY=y;
    if(photo&&!reduceMotion&&y<window.innerHeight*1.2){
      photo.style.setProperty('--parallax-y',(y*0.14).toFixed(1)+'px');
    }
  },{passive:true});

  if(reduceMotion)return;
  const baseSpeed=0.026; // ~11.4s per full repeat at 60fps
  function tick(now){
    const dt=Math.min(48,now-lastTime);
    lastTime=now;
    velocity*=Math.pow(0.92,dt/16.67);
    const speed=baseSpeed*direction+velocity*0.028;
    // Track has 4 identical items; loop seamlessly every 25% of total track width (1 item width)
    xPercent+=speed*(dt/16.67)*1.4;
    if(xPercent<=-25)xPercent+=25;
    if(xPercent>0)xPercent-=25;
    track.style.transform='translate3d('+xPercent.toFixed(4)+'%,0,0)';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// True 3D front-hemisphere wireframe globe (Dennis Snellenberg–style)
(function initHeroGlobe(){
  const canvas=$('#hero-globe-canvas');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr=Math.min(window.devicePixelRatio||1,3);
  const size=64;
  canvas.width=size*dpr;
  canvas.height=size*dpr;
  ctx.scale(dpr,dpr);

  const cx=size/2, cy=size/2, R=size*0.44;
  const roll=18*Math.PI/180;       // clockwise axial tilt
  const pitch=-18*Math.PI/180;     // downward-bowing parallels around tilted north pole matching reference
  const cosP=Math.cos(pitch), sinP=Math.sin(pitch);
  const cosR=Math.cos(roll),  sinR=Math.sin(roll);
  const latAngles=[-34*Math.PI/180, 0, 34*Math.PI/180];
  const meridianCount=8;           // 45° spacing -> 4 clean front arcs at once
  const steps=64;

  function project(lat, lon){
    const cl=Math.cos(lat), sl=Math.sin(lat);
    const x0=cl*Math.sin(lon);
    const y0=-sl;
    const z0=cl*Math.cos(lon);
    // Tilt forward/backward around X (pitch)
    const y1=y0*cosP - z0*sinP;
    const z1=y0*sinP + z0*cosP;
    // Roll clockwise around Z (axial tilt)
    const x2=x0*cosR - y1*sinR;
    const y2=x0*sinR + y1*cosR;
    return [cx+x2*R, cy+y2*R, z1];
  }

  function strokeCurve(points){
    let drawing=false;
    ctx.beginPath();
    for(let i=0;i<points.length;i++){
      const p=points[i];
      if(p[2]>=0){
        if(!drawing){ctx.moveTo(p[0],p[1]);drawing=true}
        else ctx.lineTo(p[0],p[1]);
      }else{
        drawing=false;
      }
    }
    ctx.stroke();
  }

  function draw(rot){
    ctx.clearRect(0,0,size,size);
    ctx.strokeStyle='#ffffff';
    ctx.lineCap='round';
    ctx.lineJoin='round';
    ctx.lineWidth=2.15;

    // Outer sphere rim
    ctx.beginPath();
    ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.stroke();

    // Subtle crisp inner grid lines clipped to sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.clip();
    ctx.lineWidth=1.75;

    // Latitude parallels (front hemisphere only)
    for(let li=0;li<latAngles.length;li++){
      const lat=latAngles[li];
      const pts=[];
      for(let s=0;s<=steps;s++){
        pts.push(project(lat,(s/steps)*Math.PI*2));
      }
      strokeCurve(pts);
    }

    // Meridians rotating smoothly around the tilted axis (front hemisphere only)
    for(let mi=0;mi<meridianCount;mi++){
      const lon=rot+(mi/meridianCount)*Math.PI*2;
      const pts=[];
      for(let s=0;s<=steps;s++){
        pts.push(project(-Math.PI/2+(s/steps)*Math.PI,lon));
      }
      strokeCurve(pts);
    }
    ctx.restore();
  }

  if(reduceMotion){draw(0.28);return}
  let rot=0.28;
  let last=performance.now();
  const omega=0.62; // rad/s (~10s per full 360° spin)
  function frame(now){
    const dt=Math.min(0.05,(now-last)/1000);
    last=now;
    rot=(rot-omega*dt)%(Math.PI*2);
    draw(rot);
    requestAnimationFrame(frame);
  }
  draw(rot);
  requestAnimationFrame(frame);
})();
if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>{if(main.hidden)return;entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id)})},{rootMargin:'-20% 0px -55% 0px'});
  $$('main>section').forEach(s=>observer.observe(s))
}
const certDialog=$('#certificate-dialog');
const certs={skillquest:['SkillQuest – Generative AI Literacy','Simplilearn SkillUp · Certificate number 71962905. The displayed artwork is a design preview; add your official certificate PDF or verification URL before publishing.'],google:['Google Cloud Career Readiness','The supplied portfolio design includes this certificate mockup. Add your official certificate or verification URL before presenting it as earned.'],microsoft:['Microsoft Learn Student Ambassador','The supplied portfolio design includes this certificate mockup. Add your official credential or verification URL before presenting it as earned.']};
$$('[data-certificate]').forEach(b=>b.addEventListener('click',()=>{const [title,detail]=certs[b.dataset.certificate];$('#certificate-title').textContent=title;$('#certificate-text').textContent=detail;certDialog.showModal()}));
$$('dialog').forEach(d=>{$('.close-dialog',d).addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})});
