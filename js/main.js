/* ================= RENDER ================= */
function programCard(p, i){
  return `<div class="reveal corner-tape lift glass rounded-2xl p-7 flex flex-col" data-tilt data-tilt-max="5" data-tilt-speed="400" data-tilt-glare data-tilt-max-glare="0.1">
    <div class="mono text-[10px] text-[var(--gold)] mb-2">${p.level.toUpperCase()}</div>
    <h3 class="text-xl mb-2">${p.name}</h3>
    <p class="text-sm text-dim mb-4 flex-1">${p.desc}</p>
    <div class="text-xs text-dim mb-4 space-y-1">
      <div class="flex justify-between border-b border-line pb-1"><span>Duration</span><span class="text-[var(--text)]">${p.duration}</span></div>
      <div class="flex justify-between border-b border-line pb-1"><span>Schedule</span><span class="text-[var(--text)]">${p.schedule}</span></div>
    </div>
    <ul class="text-xs text-dim mb-6 space-y-1">
      ${p.benefits.map(b=>`<li class="flex gap-2"><span class="text-[var(--gold)]">✓</span>${b}</li>`).join('')}
    </ul>
    <a href="#contact" data-nav="contact" class="ripple btn-outline text-center px-5 py-3 rounded-full text-xs font-semibold" style="transform: translateZ(20px);">Enroll Now</a>
  </div>`;
}

function renderPrograms() {
    const preview = document.getElementById('programsPreview');
    const full = document.getElementById('programsFull');
    if (preview) preview.innerHTML = programs.slice(0,3).map(programCard).join('');
    if (full) full.innerHTML = programs.map(programCard).join('');
}

function coachCard(c){
  return `<div class="reveal corner-tape lift glass rounded-2xl overflow-hidden" data-tilt data-tilt-max="8" data-tilt-speed="400" data-tilt-glare data-tilt-max-glare="0.2">
    <div class="h-72 overflow-hidden"><img loading="lazy" src="${c.img}" alt="${c.name}, ${c.role}" class="w-full h-full object-cover hover:scale-110 transition duration-700"/></div>
    <div class="p-6" style="transform: translateZ(30px);">
      <h3 class="text-xl mb-1">${c.name}</h3>
      <div class="mono text-[10px] text-[var(--gold)] mb-3">${c.role.toUpperCase()}</div>
      <div class="flex gap-4 text-xs text-dim mb-3">
        <span>${c.exp}</span><span>•</span><span>${c.medals}</span>
      </div>
      <p class="text-sm text-dim">${c.note}</p>
    </div>
  </div>`;
}

function renderCoaches() {
    const preview = document.getElementById('coachesPreview');
    const full = document.getElementById('coachesFull');
    if(preview) preview.innerHTML = coaches.map(coachCard).join('');
    if(full) full.innerHTML = coaches.map(coachCard).join('');
}

function galleryTile(g,i){
  return `<button class="reveal gallery-tile relative rounded-xl overflow-hidden h-44 md:h-56 group" data-cat="${g.cat}" data-img="${g.img}" data-alt="${g.alt}" data-tilt data-tilt-scale="1.05" data-tilt-max="10">
    <img loading="lazy" src="${g.img}" alt="${g.alt}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700"/>
    <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-3">
      <span class="mono text-[10px] text-white" style="transform: translateZ(20px);">${g.cat.toUpperCase()}</span>
    </div>
  </button>`;
}

function renderGallery() {
    const preview = document.getElementById('galleryPreview');
    const full = document.getElementById('galleryFull');
    if(preview) preview.innerHTML = galleryItems.slice(0,4).map(galleryTile).join('');
    if(full) full.innerHTML = galleryItems.map(galleryTile).join('');

    const cats = ["All", ...new Set(galleryItems.map(g=>g.cat))];
    const filters = document.getElementById('galleryFilters');
    if(filters) {
        filters.innerHTML = cats.map((c,i)=>`<button data-filter="${c}" class="filter-btn mono text-xs px-4 py-2 rounded-full border ${i===0?'border-[var(--gold)] text-[var(--gold)]':'border-line text-dim'}">${c}</button>`).join('');
    }
}

function testimonialCard(t){
  return `<div class="reveal glass corner-tape lift rounded-2xl p-7" data-tilt data-tilt-max="5" data-tilt-glare data-tilt-max-glare="0.1">
    <div class="text-[var(--gold)] mb-3" style="transform: translateZ(10px);">★★★★★</div>
    <p class="text-sm text-dim mb-5" style="transform: translateZ(20px);">"${t.quote}"</p>
    <div class="mono text-xs" style="transform: translateZ(10px);"><span class="text-[var(--text)]">${t.name}</span><span class="text-dim"> — ${t.role}</span></div>
  </div>`;
}

function renderTestimonials() {
    const preview = document.getElementById('testimonialsPreview');
    const full = document.getElementById('testimonialsFull');
    if(preview) preview.innerHTML = testimonials.slice(0,3).map(testimonialCard).join('');
    if(full) full.innerHTML = testimonials.map(testimonialCard).join('');
}

function renderFAQs() {
    const faqList = document.getElementById('faqList');
    if(!faqList) return;
    faqList.innerHTML = faqs.map((f,i)=>`
      <div class="glass rounded-xl border border-line overflow-hidden">
        <button class="faq-q w-full text-left px-6 py-4 flex justify-between items-center gap-4" data-i="${i}">
          <span class="text-sm font-medium">${f.q}</span>
          <span class="faq-icon text-[var(--gold)] text-lg leading-none transition-transform">+</span>
        </button>
        <div class="acc-content px-6" id="faq-${i}"><p class="text-sm text-dim pb-4">${f.a}</p></div>
      </div>`).join('');
}

function renderTimeline() {
    const timeline = document.getElementById('timeline');
    if(!timeline) return;
    timeline.innerHTML = timelineData.map(t=>`
      <div class="reveal relative pl-6">
        <div class="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-[var(--gold)] border-4 border-[var(--bg)]"></div>
        <div class="mono text-xs text-[var(--gold)] mb-1">${t.year}</div>
        <h3 class="text-lg mb-1">${t.title}</h3>
        <p class="text-sm text-dim">${t.text}</p>
      </div>`).join('');
}

/* ================= NAV / ROUTING ================= */
const pages = ['home','about','programs','coaches','contact'];
function showPage(name){
  if(!pages.includes(name)) name='home';
  pages.forEach(p=>{
      const pageEl = document.getElementById('page-'+p);
      if(pageEl) pageEl.classList.toggle('active', p===name);
  });
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active', a.dataset.nav===name));
  window.scrollTo({top:0, behavior:'instant' in window ? 'instant':'auto'});
  
  const mobileMenu = document.getElementById('mobileMenu');
  if(mobileMenu) mobileMenu.classList.add('hidden');
  
  if (typeof refreshReveals === 'function') refreshReveals();
  if (typeof VanillaTilt !== 'undefined') {
      VanillaTilt.init(document.querySelectorAll("[data-tilt]"));
  }
}

function initNav() {
    document.querySelectorAll('[data-nav]').forEach(a=>{
      a.addEventListener('click', e=>{
        e.preventDefault();
        const target = a.dataset.nav;
        history.pushState(null,'', '#'+target);
        showPage(target);
      });
    });
    window.addEventListener('popstate', ()=> showPage(location.hash.replace('#','')||'home'));
    showPage(location.hash.replace('#','')||'home');
    
    const mobileBtn = document.getElementById('mobileBtn');
    if(mobileBtn) {
        mobileBtn.addEventListener('click', ()=>{
            document.getElementById('mobileMenu').classList.toggle('hidden');
        });
    }
}

/* ================= THEME ================= */
function initTheme() {
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    
    function setTheme(t){
      html.setAttribute('data-theme', t);
      localStorage.setItem('ybc-theme', t);
    }
    
    if(themeToggle) {
        themeToggle.addEventListener('click', ()=>{
          setTheme(html.getAttribute('data-theme')==='dark' ? 'light' : 'dark');
        });
    }
    setTheme('dark');
}

/* ================= FAQ ACCORDION ================= */
function initFAQ() {
    const faqList = document.getElementById('faqList');
    if(!faqList) return;
    faqList.addEventListener('click', e=>{
      const btn = e.target.closest('.faq-q');
      if(!btn) return;
      const content = document.getElementById('faq-'+btn.dataset.i);
      const icon = btn.querySelector('.faq-icon');
      const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';
      document.querySelectorAll('.acc-content').forEach(c=>c.style.maxHeight='0px');
      document.querySelectorAll('.faq-icon').forEach(i=>i.style.transform='rotate(0deg)');
      if(!isOpen){ content.style.maxHeight = content.scrollHeight+'px'; icon.style.transform='rotate(45deg)'; }
    });
}

/* ================= GALLERY FILTER + LIGHTBOX ================= */
function initGalleryInteractions() {
    const filters = document.getElementById('galleryFilters');
    if(filters) {
        filters.addEventListener('click', e=>{
          const btn = e.target.closest('.filter-btn');
          if(!btn) return;
          document.querySelectorAll('.filter-btn').forEach(b=>{ b.classList.remove('border-[var(--gold)]','text-[var(--gold)]'); b.classList.add('border-line','text-dim'); });
          btn.classList.add('border-[var(--gold)]','text-[var(--gold)]'); btn.classList.remove('border-line','text-dim');
          const f = btn.dataset.filter;
          document.querySelectorAll('#galleryFull .gallery-tile').forEach(tile=>{
            tile.style.display = (f==='All' || tile.dataset.cat===f) ? '' : 'none';
          });
        });
    }

    // Event delegation for dynamically rendered gallery tiles
    document.addEventListener('click', e=>{
        const tile = e.target.closest('.gallery-tile');
        if(tile) {
            document.getElementById('lightboxImg').src = tile.dataset.img;
            document.getElementById('lightboxImg').alt = tile.dataset.alt;
            document.getElementById('lightbox').classList.remove('hidden');
            document.getElementById('lightbox').classList.add('flex');
        }
    });

    const lightboxClose = document.getElementById('lightboxClose');
    if(lightboxClose) {
        lightboxClose.addEventListener('click', ()=>{
          document.getElementById('lightbox').classList.add('hidden');
          document.getElementById('lightbox').classList.remove('flex');
        });
    }
    const lightbox = document.getElementById('lightbox');
    if(lightbox) {
        lightbox.addEventListener('click', e=>{
          if(e.target.id==='lightbox'){ e.currentTarget.classList.add('hidden'); e.currentTarget.classList.remove('flex'); }
        });
    }
}

/* ================= REGISTRATION FORM ================= */
function initForm() {
    const form = document.getElementById('regForm');
    if(!form) return;
    form.addEventListener('submit', e=>{
      e.preventDefault();
      document.getElementById('formSuccess').classList.remove('hidden');
      e.target.reset();
    });
}

/* ================= INITIALIZE ================= */
document.addEventListener('DOMContentLoaded', () => {
    renderPrograms();
    renderCoaches();
    renderGallery();
    renderTestimonials();
    renderFAQs();
    renderTimeline();
    
    initNav();
    initTheme();
    initFAQ();
    initGalleryInteractions();
    initForm();
    
    // Initialize VanillaTilt if loaded
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"));
    }
});
