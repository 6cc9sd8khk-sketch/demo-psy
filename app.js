/* Вера Лесная — анимации */
(()=>{
const {$,$$,reduce}=Kit;
Kit.hold=!reduce;

/* шапка и меню */
const hd=$('#hd'),bg=$('#bg'),menu=$('#menu');
addEventListener('scroll',()=>hd.classList.toggle('sc',scrollY>20),{passive:true});
bg.addEventListener('click',()=>{const o=!menu.classList.contains('open');menu.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);menu.setAttribute('aria-hidden',!o);o?Kit.stop():Kit.start()});
menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.classList.remove('open');bg.setAttribute('aria-expanded',false);Kit.start()}});

/* формат в форме */
const fmt=$('#fmt');
const setFmt=t=>fmt.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.textContent===t));
fmt.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setFmt(b.textContent)});
$$('[data-f]').forEach(a=>a.addEventListener('click',()=>setFmt(a.dataset.f)));
$('#f').addEventListener('submit',e=>{e.preventDefault();let ok=true;
  e.target.querySelectorAll('[required]').forEach(i=>{const b=!i.value.trim();i.classList.toggle('err',b);if(b)ok=false});
  if(ok){e.target.hidden=true;$('#ok').hidden=false;ScrollTrigger.refresh()}});

/* FAQ — плавное раскрытие */
$$('.fq-i').forEach(it=>{const b=it.querySelector('button'),a=it.querySelector('.fq-a');
  b.addEventListener('click',()=>{const o=!it.classList.contains('open');
    $$('.fq-i.open').forEach(x=>{if(x!==it){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded',false);gsap.to(x.querySelector('.fq-a'),{height:0,duration:.6,ease:'expo.out'})}});
    it.classList.toggle('open',o);b.setAttribute('aria-expanded',o);
    gsap.to(a,{height:o?'auto':0,duration:.8,ease:'expo.out',onComplete:()=>ScrollTrigger.refresh()})})});

if(reduce){$('#pl').remove();return}

/* прелоадер: один вдох */
const hh=new SplitText('#hh',{type:'lines,words',mask:'lines'});
gsap.set(hh.words,{yPercent:115});
gsap.set('.hero-in',{opacity:0,y:30});
gsap.set('#arch',{clipPath:'inset(100% 0 0 0 round 999px 999px 24px 24px)'});
gsap.set('#arch img',{scale:1.35});
gsap.set(['#leaf','#note'],{scale:0,opacity:0});
gsap.set('#blob',{scale:.6,opacity:0});
gsap.set('.hd',{y:-30,opacity:0});
Kit.stop();
const vmax=Math.max(innerWidth,innerHeight);
gsap.timeline()
  .to('#plc',{scale:1.15,duration:1.6,ease:'sine.inOut'})
  .add(()=>$('#plt').textContent='выдох')
  .to('#plc',{scale:.85,duration:.9,ease:'sine.inOut'})
  .to('#plt',{opacity:0,duration:.3},'+=.05')
  .to('#plc',{scale:vmax/60,duration:1.1,ease:'expo.in'},'<')
  .to('#pl',{backgroundColor:'transparent',duration:.01})
  .to('#plc',{opacity:0,duration:.6,ease:'power2.out'})
  .add(()=>{$('#pl').remove();Kit.start();Kit.release()},'<')
  .to('#blob',{scale:1,opacity:.75,duration:2.2,ease:'expo.out'},'<')
  .to(hh.words,{yPercent:0,duration:1.4,stagger:.06,ease:'expo.out'},'<.1')
  .to('#arch',{clipPath:'inset(0% 0 0 0 round 999px 999px 24px 24px)',duration:1.6,ease:'expo.inOut'},'<.1')
  .to('#arch img',{scale:1,duration:2.2,ease:'expo.out'},'<.3')
  .to(['#leaf','#note'],{scale:1,opacity:1,duration:1.2,stagger:.15,ease:'back.out(1.6)'},'<.6')
  .to(['.hd','.hero-in'],{y:0,opacity:1,duration:1.2,stagger:.08,ease:'expo.out'},'<-.6');

Kit.ready(()=>{
  /* герой — параллакс при уходе */
  gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
    .to('#arch',{yPercent:-12,ease:'none'},0).to('#leaf',{yPercent:-60,rotate:-20,ease:'none'},0)
    .to('#note',{yPercent:-120,ease:'none'},0).to('#blob',{yPercent:20,scale:1.15,ease:'none'},0);

  /* ДЫХАНИЕ: квадрат 4-4-4-4, ведётся прокруткой */
  const W=['Вдох','Пауза','Выдох','Пауза'],steps=$$('#brst span');let last='';
  const tl=gsap.timeline({scrollTrigger:{trigger:'#breath',start:'top top',end:'+=320%',pin:true,scrub:.6,
    onUpdate:s=>{const p=s.progress;if(p<.04){set('Листайте медленно',-1);return}
      const q=Math.min(3,Math.floor((p-.04)/.24)),inner=((p-.04)/.24)%1;const n=Math.max(1,4-Math.floor(inner*4));
      set(W[q]+' · '+n,q)}}});
  function set(t,q){if(t===last)return;last=t;$('#brw').textContent=t;steps.forEach((s,i)=>s.classList.toggle('on',i===q))}
  tl.to({},{duration:.04})
    .to('#brc',{scale:1,duration:.24,ease:'sine.inOut'})
    .to('.br-ring',{scale:1.08,opacity:.5,stagger:.02,duration:.24,ease:'sine.inOut'},'<')
    .to('#brc',{scale:1.03,duration:.24,ease:'sine.inOut'})
    .to('#brc',{scale:.3,duration:.24,ease:'sine.inOut'})
    .to('.br-ring',{scale:1,opacity:1,stagger:.02,duration:.24,ease:'sine.inOut'},'<')
    .to('#brc',{scale:.28,duration:.24});

  /* запросы — иконки рисуются линией */
  $$('.rq-i').forEach(r=>{const p=r.querySelector('path'),L=p.getTotalLength();gsap.set(p,{strokeDasharray:L,strokeDashoffset:L});
    gsap.from(r,{y:50,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:r,start:'top 92%'}});
    gsap.to(p,{strokeDashoffset:0,duration:1.6,ease:'power2.inOut',scrollTrigger:{trigger:r,start:'top 80%'}});
    r.addEventListener('mouseenter',()=>gsap.fromTo(p,{strokeDashoffset:L},{strokeDashoffset:0,duration:1,ease:'power2.inOut'}))});

  /* обо мне — точки на линии */
  $$('#edu li').forEach(li=>ScrollTrigger.create({trigger:li,start:'top 70%',onEnter:()=>li.classList.add('on'),onLeaveBack:()=>li.classList.remove('on')}));
  gsap.from('.ab-sig',{opacity:0,x:-40,rotate:-20,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:'.ab-pic',start:'top 60%'}});

  /* кабинет — горизонтальная лента */
  const tr=$('#rtr'),dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  const hz=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#room',start:'top top',end:()=>'+='+dist(),pin:'.room-pin',scrub:1,invalidateOnRefresh:true}});
  $$('.rm-in img').forEach(img=>gsap.fromTo(img,{xPercent:-8},{xPercent:8,ease:'none',scrollTrigger:{trigger:img.closest('.rm'),containerAnimation:hz,start:'left right',end:'right left',scrub:true}}));
  gsap.from('.rm-q p',{opacity:0,y:40,ease:'none',scrollTrigger:{trigger:'.rm-q',containerAnimation:hz,start:'left 90%',end:'left 50%',scrub:true}});

  /* цены — появление веером и наклон за мышью */
  gsap.from('.pc',{y:120,rotate:i=>(i-1)*6,opacity:0,duration:1.4,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'#pr',start:'top 80%'}});
  if(Kit.fine)$$('.pc').forEach(c=>{const rx=gsap.quickTo(c,'rotationX',{duration:.6}),ry=gsap.quickTo(c,'rotationY',{duration:.6});
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();ry((e.clientX-r.left)/r.width*12-6);rx(-((e.clientY-r.top)/r.height*12-6))});
    c.addEventListener('mouseleave',()=>{rx(0);ry(0)})});

  /* путь — линия рисуется прокруткой */
  const pp=$('#pap'),PL=pp.getTotalLength();gsap.set(pp,{strokeDasharray:PL,strokeDashoffset:PL});
  gsap.to(pp,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#pa',start:'top 75%',end:'bottom 60%',scrub:true}});
  gsap.from('.pa-i',{y:60,opacity:0,stagger:.12,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'#pa',start:'top 75%'}});

  /* цитата — фото отъезжает */
  gsap.to('#calmimg',{scale:1,ease:'none',scrollTrigger:{trigger:'#calm',start:'top bottom',end:'bottom top',scrub:true}});

  /* подвал */
  const fb=new SplitText('.ft-big',{type:'chars'});
  gsap.from(fb.chars,{yPercent:100,opacity:0,stagger:.04,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.ft',start:'top 90%'}});
  gsap.from('.contact',{borderRadius:'50% 50% 0 0',ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'top 40%',scrub:true}});
});
})();
