/* ================= NAV SCROLL BG ================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', ()=>{
  if(window.scrollY > 40){
    navbar.style.background = 'var(--bg)';
    navbar.style.borderColor = 'var(--border)';
    navbar.style.opacity = '0.97';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.background = 'transparent';
    navbar.style.borderColor = 'transparent';
    navbar.style.backdropFilter = 'none';
  }
  const bt = document.getElementById('backTop');
  if(window.scrollY > 500){ bt.style.opacity='1'; bt.style.pointerEvents='auto'; }
  else{ bt.style.opacity='0'; bt.style.pointerEvents='none'; }
});

const backTop = document.getElementById('backTop');
if(backTop) {
    backTop.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'}));
}

/* ================= CUSTOM CURSOR ================= */
const dot = document.getElementById('cursorDot'), ring = document.getElementById('cursorRing');
if (dot && ring) {
    window.addEventListener('mousemove', e=>{
      dot.style.left = e.clientX+'px'; dot.style.top = e.clientY+'px';
      ring.style.left = e.clientX+'px'; ring.style.top = e.clientY+'px';
    });
    document.addEventListener('mouseover', e=>{
      if(e.target.closest('a,button,input,textarea,select,.gallery-tile')){
        ring.style.width='50px'; ring.style.height='50px'; ring.style.borderColor='var(--crimson-bright)';
        ring.style.background='rgba(196, 23, 46, 0.1)';
      }
    });
    document.addEventListener('mouseout', e=>{
      if(e.target.closest('a,button,input,textarea,select,.gallery-tile')){
        ring.style.width='34px'; ring.style.height='34px'; ring.style.borderColor='var(--gold)';
        ring.style.background='transparent';
      }
    });
}

/* ================= RIPPLE ================= */
document.addEventListener('click', e=>{
  const btn = e.target.closest('.ripple');
  if(!btn) return;
  const rect = btn.getBoundingClientRect();
  const rip = document.createElement('span');
  rip.className='rip';
  const size = Math.max(rect.width, rect.height);
  rip.style.width = rip.style.height = size+'px';
  rip.style.left = (e.clientX-rect.left-size/2)+'px';
  rip.style.top = (e.clientY-rect.top-size/2)+'px';
  btn.appendChild(rip);
  setTimeout(()=>rip.remove(), 650);
});

/* ================= MAGNETIC BUTTONS ================= */
function initMagneticButtons() {
    document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn=>{
      btn.addEventListener('mousemove', e=>{
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
        // Stronger magnetic pull for premium feel
        btn.style.transform = `translate(${x*0.25}px, ${y*0.4}px)`; 
      });
      btn.addEventListener('mouseleave', ()=> {
          btn.style.transform='translate(0,0)';
      });
    });
}

/* ================= COUNTERS (GSAP) ================= */
function animateCounters(root=document){
  root.querySelectorAll('[data-count]').forEach(el=>{
    if(el.dataset.done) return;
    const target = parseInt(el.dataset.count,10);
    const suffix = el.dataset.suffix || '';
    let started = false;
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting && !started){
          started = true; el.dataset.done='1';
          gsap.fromTo({v:0}, {v:target}, {
            v:target, duration:2.5, ease:'power3.out', // slower, smoother ease
            onUpdate: function(){ el.textContent = Math.floor(this.targets()[0].v)+suffix; }
          });
          obs.disconnect();
        }
      });
    }, {threshold:0.4});
    obs.observe(el);
  });
}

/* ================= REVEAL ON SCROLL ================= */
window.refreshReveals = function(){
  document.querySelectorAll('.reveal').forEach(el=>{
    gsap.set(el, {opacity:0, y:40, scale:0.98}); // Added subtle scale for 3D feel
  });
  if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.getAll().forEach(t=>t.kill());
  }
  
  document.querySelectorAll('.reveal').forEach(el=>{
    gsap.to(el, {
      opacity:1, y:0, scale: 1, duration:1.2, ease:'expo.out',
      scrollTrigger:{ trigger:el, start:'top 85%', toggleActions:'play none none none' }
    });
  });
  animateCounters();
  initMagneticButtons();
}

/* ================= LOADER ================= */
window.addEventListener('load', ()=>{
  gsap.to('#loaderBar', {width:'100%', duration:1.2, ease:'power3.inOut'});
  setTimeout(()=>{
    const loader = document.getElementById('loader');
    if(loader) {
        loader.style.opacity='0'; 
        loader.style.visibility='hidden';
        loader.style.pointerEvents='none';
    }
  }, 1300);
});
