/* ═══════════════════════════════════════════════════════════
   Ravindu & Hasindi — Wedding Invitation Script
   Performance-first: rAF pooling, minimal canvas ops, GPU CSS
═══════════════════════════════════════════════════════════ */
(function(){
'use strict';

/* ─── Stage elements ──────────────────────────────────────── */
const loadScreen   = document.getElementById('loadScreen');
const inviteCover  = document.getElementById('inviteCover');
const inviteCard   = document.getElementById('inviteCard');
const doorStage    = document.getElementById('doorStage');
const coupleScene  = document.getElementById('coupleScene');
const mainSite     = document.getElementById('mainSite');
const skipBtn      = document.getElementById('skipBtn');

/* ─── State ───────────────────────────────────────────────── */
let stage = 0; // 0=load,1=cover,2=doors,3=couple,4=main
let introDone = false;

/* ══════════════════════════════════════════════════════════════
   COVER CANVAS — lightweight gold dust only
══════════════════════════════════════════════════════════════ */
const coverCvs = document.getElementById('coverCanvas');
const cctx = coverCvs.getContext('2d');
let coverParticles = [];
let coverRaf;

function resizeCoverCanvas(){
  coverCvs.width  = window.innerWidth;
  coverCvs.height = window.innerHeight;
}
resizeCoverCanvas();

function initCoverParticles(){
  coverParticles = [];
  for(let i=0;i<55;i++) coverParticles.push(newCoverP());
}

function newCoverP(){
  return {
    x: Math.random()*coverCvs.width,
    y: Math.random()*coverCvs.height,
    r: Math.random()*1.8+.4,
    vy: -(Math.random()*.35+.1),
    vx: (Math.random()-.5)*.15,
    a: Math.random(),
    da: Math.random()*.01+.003,
    phase: Math.random()*Math.PI*2
  };
}

function animateCover(){
  if(stage!==1){ cancelAnimationFrame(coverRaf); return; }
  cctx.clearRect(0,0,coverCvs.width,coverCvs.height);
  coverParticles.forEach(p=>{
    p.phase+=.015;
    p.y+=p.vy;
    p.x+=p.vx+Math.sin(p.phase)*.3;
    p.a = (Math.sin(p.phase)+1)*.45+.05;
    if(p.y<-10||p.a<.01){
      p.y=coverCvs.height+10;
      p.x=Math.random()*coverCvs.width;
    }
    cctx.save();
    cctx.globalAlpha=p.a;
    cctx.fillStyle='#D4AF37';
    cctx.shadowBlur=6;cctx.shadowColor='#D4AF37';
    cctx.beginPath();cctx.arc(p.x,p.y,p.r,0,Math.PI*2);cctx.fill();
    cctx.restore();
  });
  coverRaf = requestAnimationFrame(animateCover);
}

/* ══════════════════════════════════════════════════════════════
   DOOR SPARKLE CANVAS
══════════════════════════════════════════════════════════════ */
const doorCvs  = document.getElementById('doorSparkCanvas');
const dctx     = doorCvs.getContext('2d');
let doorSparks = [];
let doorRaf;

function resizeDoorCanvas(){
  doorCvs.width  = window.innerWidth;
  doorCvs.height = window.innerHeight;
}
resizeDoorCanvas();

function newDoorSpark(){
  const cx = window.innerWidth/2, cy = window.innerHeight/2;
  const angle = Math.random()*Math.PI*2;
  const dist  = Math.random()*180+30;
  return {
    x:cx+Math.cos(angle)*dist,
    y:cy+Math.sin(angle)*dist,
    vx:(Math.random()-.5)*3,
    vy:(Math.random()-.5)*3,
    r:Math.random()*3+.5,
    a:1, da:.025
  };
}

function burstDoorSparks(){
  for(let i=0;i<60;i++) doorSparks.push(newDoorSpark());
}

function animateDoor(){
  if(stage!==2){ cancelAnimationFrame(doorRaf); return; }
  dctx.clearRect(0,0,doorCvs.width,doorCvs.height);
  doorSparks = doorSparks.filter(s=>s.a>0);
  doorSparks.forEach(s=>{
    s.x+=s.vx; s.y+=s.vy; s.a-=s.da; s.vy+=.04;
    dctx.save();
    dctx.globalAlpha=Math.max(0,s.a);
    dctx.fillStyle='#D4AF37';
    dctx.shadowBlur=8;dctx.shadowColor='#FFD700';
    dctx.beginPath();dctx.arc(s.x,s.y,s.r,0,Math.PI*2);dctx.fill();
    dctx.restore();
  });
  doorRaf = requestAnimationFrame(animateDoor);
}

/* ══════════════════════════════════════════════════════════════
   COUPLE CANVAS — hearts + petals
══════════════════════════════════════════════════════════════ */
const coupleCvs  = document.getElementById('coupleCanvas');
const cpctx      = coupleCvs.getContext('2d');
let couplePs     = [];
let coupleRaf;

function resizeCoupleCanvas(){
  coupleCvs.width  = window.innerWidth;
  coupleCvs.height = window.innerHeight;
}
resizeCoupleCanvas();

function newCoupleP(){
  return {
    x:Math.random()*coupleCvs.width,
    y:coupleCvs.height+20,
    vy:-(Math.random()*.7+.3),
    vx:(Math.random()-.5)*.5,
    r:Math.random()*2+.8,
    a:Math.random()*.7+.2,
    phase:Math.random()*Math.PI*2,
    char:['✨','🌸','🌺','❤️','💛'][Math.floor(Math.random()*5)],
    isEmoji:true, size:Math.random()*14+8,
    rotation:Math.random()*Math.PI*2,
    rotV:(Math.random()-.5)*.025
  };
}

function initCouplePs(){
  couplePs=[];
  for(let i=0;i<30;i++){
    const p=newCoupleP();
    p.y=Math.random()*coupleCvs.height;
    couplePs.push(p);
  }
}

function animateCouple(){
  if(stage!==3){ cancelAnimationFrame(coupleRaf); return; }
  cpctx.clearRect(0,0,coupleCvs.width,coupleCvs.height);
  couplePs.forEach(p=>{
    p.phase+=.012;
    p.x+=p.vx+Math.sin(p.phase)*.4;
    p.y+=p.vy;
    p.rotation+=p.rotV;
    if(p.y<-30) { p.y=coupleCvs.height+20; p.x=Math.random()*coupleCvs.width; }
    cpctx.save();
    cpctx.globalAlpha=p.a*.8;
    cpctx.translate(p.x,p.y);cpctx.rotate(p.rotation);
    cpctx.font=`${p.size}px serif`;
    cpctx.textAlign='center';cpctx.textBaseline='middle';
    cpctx.fillText(p.char,0,0);
    cpctx.restore();
  });
  coupleRaf=requestAnimationFrame(animateCouple);
}

/* ══════════════════════════════════════════════════════════════
   SITE CANVAS — subtle sparkle overlay (lightweight)
══════════════════════════════════════════════════════════════ */
const siteCvs  = document.getElementById('siteCanvas');
const sctx     = siteCvs.getContext('2d');
let sitePs     = [];
let siteRaf;

function resizeSiteCanvas(){
  siteCvs.width  = window.innerWidth;
  siteCvs.height = window.innerHeight;
}
resizeSiteCanvas();

function initSitePs(){
  sitePs=[];
  const CHARS=['🌸','✨','💛','🌺'];
  for(let i=0;i<25;i++){
    sitePs.push({
      x:Math.random()*siteCvs.width,
      y:Math.random()*siteCvs.height,
      vy:-(Math.random()*.5+.2),
      vx:(Math.random()-.5)*.3,
      phase:Math.random()*Math.PI*2,
      char:CHARS[Math.floor(Math.random()*CHARS.length)],
      size:Math.random()*12+7,
      a:.4,rotation:0,rotV:(Math.random()-.5)*.02
    });
  }
  // static sparkles
  for(let i=0;i<50;i++){
    sitePs.push({
      x:Math.random()*siteCvs.width,
      y:Math.random()*siteCvs.height,
      isSparkle:true,
      r:Math.random()*1.5+.3,
      phase:Math.random()*Math.PI*2,
      speed:Math.random()*.015+.006
    });
  }
}

let siteVisible=false;

function animateSite(){
  if(!siteVisible){ siteRaf=requestAnimationFrame(animateSite); return; }
  sctx.clearRect(0,0,siteCvs.width,siteCvs.height);

  sitePs.forEach(p=>{
    if(p.isSparkle){
      p.phase+=p.speed;
      const a=(Math.sin(p.phase)+1)*.3;
      sctx.save();sctx.globalAlpha=a;sctx.fillStyle='#D4AF37';
      sctx.shadowBlur=6;sctx.shadowColor='#D4AF37';
      sctx.beginPath();sctx.arc(p.x,p.y,p.r,0,Math.PI*2);sctx.fill();
      sctx.restore();
      return;
    }
    p.phase+=.01;p.x+=p.vx+Math.sin(p.phase)*.3;p.y+=p.vy;p.rotation+=p.rotV;
    if(p.y<-30){p.y=siteCvs.height+20;p.x=Math.random()*siteCvs.width;}
    sctx.save();
    sctx.globalAlpha=.35;
    sctx.translate(p.x,p.y);sctx.rotate(p.rotation);
    sctx.font=`${p.size}px serif`;sctx.textAlign='center';sctx.textBaseline='middle';
    sctx.fillText(p.char,0,0);
    sctx.restore();
  });
  siteRaf=requestAnimationFrame(animateSite);
}

window.addEventListener('resize',()=>{
  resizeCoverCanvas(); resizeDoorCanvas(); resizeCoupleCanvas(); resizeSiteCanvas();
},{passive:true});

/* ══════════════════════════════════════════════════════════════
   STAGE MACHINE
══════════════════════════════════════════════════════════════ */
function goStage(n){
  stage=n;

  // Hide all stages first (only toggle visibility, not display)
  inviteCover.classList.remove('visible','out');
  doorStage.classList.remove('visible','open','out');
  coupleScene.classList.remove('visible','out');

  switch(n){
    case 1: showCover(); break;
    case 2: showDoors(); break;
    case 3: showCouple(); break;
    case 4: showMain(); break;
  }
}

function showCover(){
  initCoverParticles();
  inviteCover.classList.add('visible');
  setTimeout(()=>{ inviteCard.classList.add('show'); },100);
  coverRaf=requestAnimationFrame(animateCover);
}

function showDoors(){
  inviteCover.classList.add('out');
  doorStage.classList.add('visible');
  resizeDoorCanvas();
  animateDoor();
  // Open doors after 0.7s
  setTimeout(()=>{
    doorStage.classList.add('open');
    burstDoorSparks();
  },700);
  // Move to couple after doors finish
  setTimeout(()=>{ goStage(3); },2400);
}

function showCouple(){
  doorStage.classList.add('out');
  coupleScene.classList.add('visible');
  initCouplePs();
  coupleRaf=requestAnimationFrame(animateCouple);
  // Auto-advance to main after 5s
  setTimeout(()=>{ if(stage===3) goStage(4); },5200);
}

function showMain(){
  coupleScene.classList.add('out');
  mainSite.classList.add('visible');
  mainSite.removeAttribute('aria-hidden');
  siteVisible=true;
  initSitePs();
  if(!siteRaf) siteRaf=requestAnimationFrame(animateSite);
  introDone=true;
  // Start countdown
  updateCountdown();
  cdInterval=setInterval(updateCountdown,1000);
}

/* ══════════════════════════════════════════════════════════════
   BOOT
══════════════════════════════════════════════════════════════ */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    loadScreen.classList.add('out');
    setTimeout(()=>{ loadScreen.style.display='none'; goStage(1); },750);
  },2000);
});

/* Cover tap */
inviteCard.addEventListener('click', ()=>{ if(stage===1) goStage(2); });
inviteCard.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&stage===1) goStage(2); });
inviteCard.setAttribute('tabindex','0');

/* Skip button */
skipBtn.addEventListener('click', ()=>{ goStage(4); });

/* ══════════════════════════════════════════════════════════════
   NAV
══════════════════════════════════════════════════════════════ */
const nav        = document.getElementById('nav');
const burgerBtn  = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll',()=>{
  if(window.scrollY>60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
},{passive:true});

burgerBtn.addEventListener('click',()=>{
  const open = burgerBtn.classList.toggle('open');
  mobileMenu.classList.toggle('open',open);
  burgerBtn.setAttribute('aria-expanded',open);
  mobileMenu.setAttribute('aria-hidden',!open);
});

mobileMenu.querySelectorAll('a').forEach(a=>{
  a.addEventListener('click',()=>{
    burgerBtn.classList.remove('open');
    mobileMenu.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded','false');
    mobileMenu.setAttribute('aria-hidden','true');
  });
});

/* ══════════════════════════════════════════════════════════════
   COUNTDOWN
══════════════════════════════════════════════════════════════ */
const WEDDING = new Date('2027-09-11T10:30:00');
const cdD=document.getElementById('cdD'),cdH=document.getElementById('cdH'),
      cdM=document.getElementById('cdM'),cdS=document.getElementById('cdS');
let cdInterval;

function pad2(n){ return String(n).padStart(2,'0'); }

function setCD(el,val){
  if(el.textContent!==val){
    el.classList.remove('flip');
    void el.offsetWidth;
    el.classList.add('flip');
    el.textContent=val;
  }
}

function updateCountdown(){
  const diff=WEDDING-new Date();
  if(diff<=0){ [cdD,cdH,cdM,cdS].forEach(e=>e.textContent='00'); return; }
  setCD(cdD,String(Math.floor(diff/86400000)).padStart(3,'0'));
  setCD(cdH,pad2(Math.floor((diff%86400000)/3600000)));
  setCD(cdM,pad2(Math.floor((diff%3600000)/60000)));
  setCD(cdS,pad2(Math.floor((diff%60000)/1000)));
}

/* ══════════════════════════════════════════════════════════════
   INTERSECTION OBSERVER — section reveals + staggered cards
══════════════════════════════════════════════════════════════ */
const revealObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('vis'); revealObs.unobserve(e.target); }
  });
},{threshold:.1});

const cardObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.gc,.ei,.gi').forEach((c,i)=>{
        setTimeout(()=>{ c.style.opacity='1'; c.style.transform='translateY(0)'; },i*100);
      });
      cardObs.unobserve(e.target);
    }
  });
},{threshold:.06});

// Init after main site visible
function initObservers(){
  document.querySelectorAll('.rv').forEach(el=>revealObs.observe(el));
  document.querySelectorAll('.gc,.ei,.gi').forEach(c=>{
    c.style.opacity='0';c.style.transform='translateY(26px)';
    c.style.transition='opacity .6s ease,transform .6s cubic-bezier(.4,0,.2,1)';
  });
  document.querySelectorAll('.sec').forEach(s=>cardObs.observe(s));
}

// Call once main is shown
const mainMutObs = new MutationObserver(()=>{
  if(mainSite.classList.contains('visible')){ initObservers(); mainMutObs.disconnect(); }
});
mainMutObs.observe(mainSite,{attributes:true,attributeFilter:['class']});

/* ══════════════════════════════════════════════════════════════
   PARALLAX — hero bg only (passive scroll, GPU transform)
══════════════════════════════════════════════════════════════ */
const heroBg = document.querySelector('.hero-bg');
let ticking=false;
window.addEventListener('scroll',()=>{
  if(!ticking){
    requestAnimationFrame(()=>{
      if(heroBg){
        const y=window.scrollY*.25;
        heroBg.style.transform=`scale(1.1) translateY(${y}px)`;
      }
      ticking=false;
    });
    ticking=true;
  }
},{passive:true});

/* ══════════════════════════════════════════════════════════════
   MUSIC — Web Audio ambient drone
══════════════════════════════════════════════════════════════ */
const musicBtn = document.getElementById('musicBtn');
let audioCtx, gainNode, musicOn=false;

function initAudio(){
  if(audioCtx) return;
  audioCtx = new(window.AudioContext||window.webkitAudioContext)();
  gainNode  = audioCtx.createGain();
  gainNode.gain.setValueAtTime(0,audioCtx.currentTime);
  gainNode.connect(audioCtx.destination);

  // Harmonic drone: C, E, G, C5
  [261.63,329.63,392,523.25].forEach((freq,i)=>{
    const osc=audioCtx.createOscillator();
    const g=audioCtx.createGain();
    osc.type='sine';
    osc.frequency.setValueAtTime(freq,audioCtx.currentTime);
    g.gain.setValueAtTime(i===0?.09:.035,audioCtx.currentTime);
    osc.connect(g);g.connect(gainNode);osc.start();
  });
  const lfo=audioCtx.createOscillator(),lg=audioCtx.createGain();
  lfo.frequency.setValueAtTime(3.5,audioCtx.currentTime);
  lg.gain.setValueAtTime(2.5,audioCtx.currentTime);
  lfo.connect(lg);lfo.start();
}

musicBtn.addEventListener('click',()=>{
  initAudio();
  if(musicOn){
    gainNode.gain.setTargetAtTime(0,audioCtx.currentTime,.4);
    musicOn=false;
    musicBtn.querySelector('span').textContent='♪';
    musicBtn.style.color='';
  } else {
    gainNode.gain.setTargetAtTime(.45,audioCtx.currentTime,.4);
    musicOn=true;
    musicBtn.querySelector('span').textContent='♫';
    musicBtn.style.color='#FF9966';
  }
});

/* ══════════════════════════════════════════════════════════════
   RSVP
══════════════════════════════════════════════════════════════ */
const rsvpForm = document.getElementById('rsvpForm');
const rsvpOk   = document.getElementById('rsvpOk');
const rsvpBtn  = document.getElementById('rsvpBtn');
const rsvpTxt  = document.getElementById('rsvpTxt');
let attVal='yes';

document.querySelectorAll('.att').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.att').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    attVal=btn.dataset.v;
  });
});

rsvpBtn.addEventListener('click',()=>{
  const name =document.getElementById('gN').value.trim();
  const email=document.getElementById('gE').value.trim();
  if(!name)  { shake(document.getElementById('gN')); return; }
  if(!validEmail(email)){ shake(document.getElementById('gE')); return; }

  rsvpTxt.textContent='Sending…';
  rsvpBtn.disabled=true;

  setTimeout(()=>{
    rsvpForm.style.transition='opacity .4s,transform .4s';
    rsvpForm.style.opacity='0';rsvpForm.style.transform='translateY(-16px)';
    setTimeout(()=>{
      rsvpForm.style.display='none';
      rsvpOk.hidden=false;
      rsvpOk.style.opacity='0';rsvpOk.style.transform='translateY(16px)';
      rsvpOk.style.transition='opacity .5s,transform .5s';
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        rsvpOk.style.opacity='1';rsvpOk.style.transform='translateY(0)';
      }));
      if(attVal==='yes') launchConfetti();
    },420);
  },1100);
});

function validEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function shake(el){
  el.style.borderColor='#FF4444';
  el.style.animation='none';
  void el.offsetWidth;
  el.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}],{duration:300,easing:'ease'});
  setTimeout(()=>{ el.style.borderColor=''; },1600);
}

/* ══════════════════════════════════════════════════════════════
   CONFETTI
══════════════════════════════════════════════════════════════ */
function launchConfetti(){
  const cvs=document.getElementById('confettiCvs');
  const ctx=cvs.getContext('2d');
  cvs.width=cvs.parentElement.clientWidth;
  cvs.height=cvs.parentElement.clientHeight;
  const COLORS=['#D4AF37','#F9E7E7','#7A1F1F','#0F5C4D','#FFFDF7','#FFB347'];
  const bits=[];
  for(let i=0;i<120;i++){
    bits.push({
      x:cvs.width/2, y:cvs.height*.35,
      vx:(Math.random()-.5)*14, vy:(Math.random()-.75)*14,
      s:Math.random()*9+3,
      color:COLORS[Math.floor(Math.random()*COLORS.length)],
      rot:Math.random()*360, rv:(Math.random()-.5)*8,
      a:1, shape:Math.random()>.5?'r':'c'
    });
  }
  let fr=0;
  (function draw(){
    ctx.clearRect(0,0,cvs.width,cvs.height);
    bits.forEach(b=>{
      b.x+=b.vx; b.y+=b.vy; b.vy+=.3; b.vx*=.98; b.rot+=b.rv; b.a-=.013;
      if(b.a<=0) return;
      ctx.save(); ctx.globalAlpha=b.a; ctx.fillStyle=b.color;
      ctx.translate(b.x,b.y); ctx.rotate(b.rot*Math.PI/180);
      if(b.shape==='r') ctx.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);
      else { ctx.beginPath();ctx.arc(0,0,b.s/2,0,Math.PI*2);ctx.fill(); }
      ctx.restore();
    });
    if(++fr<180) requestAnimationFrame(draw);
    else ctx.clearRect(0,0,cvs.width,cvs.height);
  })();
}

/* ══════════════════════════════════════════════════════════════
   GALLERY LIGHTBOX
══════════════════════════════════════════════════════════════ */
const lb=document.getElementById('lb'), lbX=document.getElementById('lbX'), lbBody=document.getElementById('lbBody');

document.querySelectorAll('.gi').forEach(item=>{
  item.addEventListener('click',()=>{
    const ei=item.dataset.ei||'🌸', et=item.dataset.et||'Photo';
    lbBody.innerHTML=`<div style="text-align:center">
      <div style="font-size:4rem;margin-bottom:1rem">${ei}</div>
      <div style="font-family:'Great Vibes',cursive;font-size:2rem;color:#D4AF37">${et}</div>
      <p style="font-size:.75rem;opacity:.4;margin-top:.8rem;font-style:italic">Replace placeholders with your photos in the HTML</p>
    </div>`;
    lb.hidden=false;
    document.body.style.overflow='hidden';
  });
  item.setAttribute('tabindex','0');
  item.addEventListener('keydown',e=>{ if(e.key==='Enter') item.click(); });
});

function closeLB(){ lb.hidden=true; document.body.style.overflow=''; }
lbX.addEventListener('click',closeLB);
lb.addEventListener('click',e=>{ if(e.target===lb) closeLB(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!lb.hidden) closeLB(); });

/* ══════════════════════════════════════════════════════════════
   ACTIVE NAV HIGHLIGHT
══════════════════════════════════════════════════════════════ */
const navLinks = document.querySelectorAll('.nav-links a');
const secObs   = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navLinks.forEach(a=>{
        a.style.color = (a.getAttribute('href')==='#'+e.target.id) ? 'var(--go)' : '';
      });
    }
  });
},{rootMargin:'-50% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>secObs.observe(s));

})();
