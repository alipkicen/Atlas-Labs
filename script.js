/* ── CURSOR ── */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0,raf=true;

document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY });
document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
document.addEventListener('mouseup',   () => document.body.classList.remove('clicking'));

(function loop(){
  dot.style.left=mx+'px'; dot.style.top=my+'px';
  rx+=(mx-rx)*.1; ry+=(my-ry)*.1;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a,button,.p-box,.c-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hov'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hov'));
});

/* ── SCROLL PROGRESS ── */
const prog = document.getElementById('prog');
function onScroll(){
  const pct = window.scrollY/(document.body.scrollHeight-innerHeight)*100;
  prog.style.width = pct+'%';
  document.getElementById('nav').classList.toggle('stuck', window.scrollY>50);
}
window.addEventListener('scroll', onScroll, {passive:true});

/* ── HAMBURGER ── */
const hbg     = document.getElementById('hbg');
const mobMenu = document.getElementById('mobMenu');
hbg.addEventListener('click',()=>{
  hbg.classList.toggle('open');
  mobMenu.classList.toggle('open');
});
document.querySelectorAll('.ml').forEach(l=>l.addEventListener('click',()=>{
  hbg.classList.remove('open'); mobMenu.classList.remove('open');
}));

/* ── MAGNETIC EFFECT ── */
document.querySelectorAll('.mag').forEach(el=>{
  el.addEventListener('mousemove', e=>{
    const r=el.getBoundingClientRect();
    const dx=(e.clientX-r.left-r.width/2)*.3;
    const dy=(e.clientY-r.top-r.height/2)*.3;
    el.style.transition='transform .1s';
    el.style.transform=`translate(${dx}px,${dy}px)`;
  });
  el.addEventListener('mouseleave',()=>{
    el.style.transition='transform .55s cubic-bezier(.16,1,.3,1)';
    el.style.transform='translate(0,0)';
  });
});

/* ══════════════════════════════════════════════════════════════
   1. LENIS SMOOTH SCROLL (with mobile-safe fallback)
══════════════════════════════════════════════════════════════ */
let _lenis = null;
try {
  if (typeof Lenis !== 'undefined') {
    _lenis = new Lenis({
      duration: 1.25,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    function lenisRaf(time){ _lenis.raf(time); requestAnimationFrame(lenisRaf); }
    requestAnimationFrame(lenisRaf);
    if (typeof ScrollTrigger !== 'undefined') {
      _lenis.on('scroll', ScrollTrigger.update);
    }
  }
} catch(e) { console.warn('Lenis failed, using native scroll', e); }

if (typeof gsap !== 'undefined') { gsap.ticker.lagSmoothing(0); }

/* ══════════════════════════════════════════════════════════════
   2. GSAP SCROLL REVEAL
══════════════════════════════════════════════════════════════ */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.rv').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: el.classList.contains('d1') ? 0.1
             : el.classList.contains('d2') ? 0.22
             : el.classList.contains('d3') ? 0.34 : 0,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Hero stagger (homepage only — verify.html and other pages have no .hero)
  if (document.querySelector('.hero')) {
  const heroTl = gsap.timeline({ delay: 0.2 });
  heroTl
    .fromTo('.h-eyebrow',
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .fromTo('.h-title .inn',
      { y: '108%' },
      { y: '0%', duration: 0.75, ease: 'expo.out', stagger: 0.08 }, '-=0.3')
    .fromTo('.h-sub',
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    .fromTo('.h-btns',
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .fromTo('.h-scroll',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.3');
  }

  gsap.fromTo('nav',
    { opacity: 0, y: -12 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.1 }
  );

  gsap.utils.toArray('.p-box').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        ease: 'power3.out',
        delay: (i % 4) * 0.06,
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Commitment section stagger (homepage only)
  if (document.querySelector('.c-grid')) {
  gsap.fromTo('.c-item',
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.c-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );
  }
} else {
  // GSAP unavailable — make all .rv elements visible immediately
  document.querySelectorAll('.rv,.h-eyebrow,.h-sub,.h-btns,.h-scroll').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}

// Recalculate scroll-trigger positions once fonts/images have actually
// finished loading — without this, content that sits above the fold
// (like verify.html's panel) can get measured too early and never
// reveal itself since nothing ever scrolls to re-trigger it.
if (typeof ScrollTrigger !== 'undefined') {
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}

// Safety net: whatever the cause, never leave real content permanently
// invisible. Anything still hidden after 2.5s gets force-shown.
setTimeout(() => {
  document.querySelectorAll('.rv').forEach(el => {
    if (getComputedStyle(el).opacity === '0') {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  });
}, 2500);



/* ══════════════════════════════════════════════════════════════
   4. ENHANCED MAGNETIC CURSOR (desktop only)
══════════════════════════════════════════════════════════════ */
if (window.matchMedia('(hover: hover)').matches && typeof gsap !== 'undefined') {
  try {
    document.querySelectorAll('.mag, .btn-p, .btn-g, .n-cta').forEach(el => {
      const clone = el.cloneNode(true);
      el.parentNode.replaceChild(clone, el);

      clone.addEventListener('mousemove', e => {
        const r = clone.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width  / 2) * 0.35;
        const dy = (e.clientY - r.top  - r.height / 2) * 0.35;
        gsap.to(clone, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
        gsap.to('#cur-ring', { scale: 1.8, borderColor: 'var(--accent)', duration: 0.2 });
      });

      clone.addEventListener('mouseleave', () => {
        gsap.to(clone, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        gsap.to('#cur-ring', { scale: 1, borderColor: 'rgba(201,169,110,.45)', duration: 0.35 });
      });
    });

    // Click burst
    document.addEventListener('click', e => {
      const burst = document.createElement('div');
      burst.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;
        width:6px;height:6px;border-radius:50%;background:var(--accent);
        pointer-events:none;z-index:9998;transform:translate(-50%,-50%);`;
      document.body.appendChild(burst);
      gsap.to(burst, { scale: 6, opacity: 0, duration: 0.55, ease: 'power2.out',
        onComplete: () => burst.remove() });
    });
  } catch(e) { console.warn('Magnetic cursor failed', e); }
}

/* ══════════════════════════════════════════════════════════════
   5. PARTICLE BACKGROUND
══════════════════════════════════════════════════════════════ */
try {
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [], mouse = { x: -9999, y: -9999 };

    function resizeCanvas(){
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

    // Fewer particles on mobile for performance
    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile
      ? Math.min(55, Math.floor((window.innerWidth * window.innerHeight) / 14000))
      : Math.min(120, Math.floor((window.innerWidth * window.innerHeight) / 9000));

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.5 + 0.4,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    function drawParticles(){
      ctx.clearRect(0, 0, W, H);

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(201,169,110,${(1 - dist/130) * 0.1})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
        const md = Math.sqrt(mdx*mdx + mdy*mdy);
        if (md < 100 && md > 0) {
          const force = (100 - md) / 100;
          p.vx += (mdx / md) * force * 0.6;
          p.vy += (mdy / md) * force * 0.6;
        }
        const spd = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
        if (spd > 2) { p.vx = (p.vx/spd)*2; p.vy = (p.vy/spd)*2; }
        p.vx *= 0.98; p.vy *= 0.98;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        grad.addColorStop(0, `rgba(201,169,110,${p.alpha})`);
        grad.addColorStop(1, `rgba(201,169,110,0)`);
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }
} catch(e) { console.warn('Particles failed', e); }

/* ── COUNTER ANIMATION ── */
function animCount(el, target, pre='', suf='', dur=1700){
  let start=null;
  const step=ts=>{
    if(!start) start=ts;
    const p=Math.min((ts-start)/dur,1);
    const e=1-Math.pow(1-p,3);
    el.textContent=pre+Math.round(e*target)+suf;
    if(p<1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const cntObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el=e.target;
      animCount(el,+el.dataset.count,el.dataset.pre||'',el.dataset.suf||'');
      cntObs.unobserve(el);
    }
  });
},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cntObs.observe(el));

/* ── 3D CARD TILT ── */
document.querySelectorAll('.tilt').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    card.style.transition='transform .08s';
    card.style.transform=`perspective(1400px) rotateY(${x*4}deg) rotateX(${-y*2.5}deg) scale3d(1.008,1.008,1.008)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transition='transform .6s cubic-bezier(.16,1,.3,1)';
    card.style.transform='perspective(1400px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
  });
});

/* ── PARALLAX HERO ORB ── */
const orb = document.querySelector('.h-orb');
window.addEventListener('scroll',()=>{
  if(orb) orb.style.transform=`translate(-50%, calc(-60% + ${window.scrollY*.25}px))`;
},{passive:true});

/* ── SMOOTH ANCHOR ──
   IMPORTANT: when Lenis is running it owns the scroll position every
   animation frame, so a plain t.scrollIntoView() gets fought/overridden
   the instant Lenis's next tick runs — the page either snaps back or
   the click looks like it "did nothing". Route through lenis.scrollTo()
   instead so the two don't fight, and only fall back to scrollIntoView
   when Lenis isn't available. */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const t = document.querySelector(href);
    if (!t) return;
    e.preventDefault();
    if (_lenis) {
      _lenis.scrollTo(t, { offset: -80 });
    } else {
      t.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

/* ── LOADER ──────────────────────────────────────────────────── */
(function(){
  document.body.style.overflow = 'hidden';
  const loader = document.getElementById('loader');
  const fill   = document.getElementById('ldFill');
  const glow   = document.getElementById('ldGlow');
  const pct    = document.getElementById('ldPct');

  let progress = 0;
  const steps = [
    {target:22, delay:50},  {target:45, delay:35},
    {target:68, delay:55},  {target:84, delay:65},
    {target:94, delay:80},  {target:100,delay:60}
  ];
  let stepIdx = 0;

  function runStep(){
    if(stepIdx >= steps.length) return;
    const {target, delay} = steps[stepIdx++];
    const increment = (target - progress) / 18;
    function tick(){
      progress = Math.min(progress + increment, target);
      const p = Math.round(progress);
      fill.style.width = p + '%';
      glow.style.opacity = p > 2 ? '1' : '0';
      if(pct) pct.textContent = p + '%';
      if(progress < target) requestAnimationFrame(tick);
      else setTimeout(runStep, delay);
    }
    requestAnimationFrame(tick);
  }

  // Start slightly delayed for the CSS animations to play first
  setTimeout(runStep, 900);

  // Dismiss loader when at 100%
  function dismiss(){
    if(progress >= 99){
      setTimeout(()=>{
        loader.classList.add('hide');
        document.body.style.overflow = '';
        setTimeout(()=>{ if(loader.parentNode) loader.parentNode.removeChild(loader); }, 950);
      }, 300);
    } else {
      setTimeout(dismiss, 80);
    }
  }
  setTimeout(dismiss, 900);
})();

/* ── CATEGORY FILTERING ── */
function filterProducts(category) {
  // Update active tab
  document.querySelectorAll('.cat-tab').forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-filter') === category);
  });

  // Show/hide individual product boxes based on category
  document.querySelectorAll('.p-box').forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    if (cardCategory === category) {
      card.style.display = '';
      // Force instantly visible — bypasses GSAP's scroll-triggered
      // fade-in, which would otherwise wait for a scroll position
      // calculated before the tab filter changed the page layout.
      card.style.opacity = '1';
      card.style.transform = 'none';
      card.style.animation = 'fadeIn .35s ease-out';
    } else {
      card.style.display = 'none';
    }
  });

  // Hide the whole grid container for categories with no visible cards,
  // and hide category dividers that don't match.
  document.querySelectorAll('.p-grid').forEach(grid => {
    const hasMatch = grid.querySelector(`.p-box[data-category="${category}"]`);
    grid.style.display = hasMatch ? 'grid' : 'none';
  });
  document.querySelectorAll('.cat-divider').forEach(divider => {
    divider.style.display = (divider.getAttribute('id') === category) ? 'flex' : 'none';
  });

  // Recalculate scroll trigger positions now that the layout has
  // changed size, so any remaining scroll-based effects stay accurate.
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

document.querySelectorAll('.cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    filterProducts(tab.getAttribute('data-filter'));
  });
});

// Apply default filter (Performance) immediately on initial render
filterProducts('performance');


/* ══════════════════════════════════════════════════════════════
   ATLAS RESEARCH LABS — Product Verification
   Talks to Supabase via the `verify_product_code` RPC function
   defined in supabase_setup.sql. That function is the ONLY thing
   the anon key is allowed to call for this feature (see the SQL
   file's comments) — there is no direct table access from here.
══════════════════════════════════════════════════════════════ */

// ─── 1. CONFIG — paste your project's values in here ───────────
// Find both in: Supabase Dashboard → Settings → API
const SUPABASE_URL = 'https://rsinffxwelunitfwolok.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzaW5mZnh3ZWx1bml0ZndvbG9rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM2MDUxNjAsImV4cCI6MjA5OTE4MTE2MH0.azBGK0f_6we9vhFB-t1CFQVgltpF5aIgWWpjqBGu_Fg';

// `supabase` is the global exposed by the CDN script tag in verify.html
const _sb = (typeof supabase !== 'undefined' && SUPABASE_URL.startsWith('http'))
  ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// ─── 2. DOM refs ────────────────────────────────────────────────
const vInput   = document.getElementById('batchInput');
const vBtn     = document.getElementById('verifyBtn');
const vResult  = document.getElementById('verifyResult');

let isChecking = false;

// ─── 3. Rendering helpers ───────────────────────────────────────
function formatDate(d) {
  if (!d) return null;
  const dt = new Date(d + 'T00:00:00');
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderAuthentic(row, code) {
  const mfg = formatDate(row.manufactured_date);
  const warnBlock = row.previously_verified
    ? `<div class="v-rwarn">⚠ This product has been verified previously (checked ${row.verification_count} times). If you did not purchase from an authorized seller, please inspect the product carefully.</div>`
    : '';

  vResult.innerHTML = `
    <div class="v-rcard ok">
      <div class="v-ricon">✓</div>
      <div>
        <div class="v-rtitle">Authentic Atlas Product</div>
        <div class="v-rmeta">
          Product <span>${escapeHtml(row.product_name)}</span><br>
          ${row.batch_number ? `Batch <span>${escapeHtml(row.batch_number)}</span><br>` : ''}
          ${mfg ? `Manufactured <span>${mfg}</span><br>` : ''}
          Status <span>${row.previously_verified ? 'Previously verified' : 'First verification'}</span>
        </div>
        ${warnBlock}
      </div>
    </div>`;
}

function renderInvalid(code) {
  vResult.innerHTML = `
    <div class="v-rcard bad">
      <div class="v-ricon">✗</div>
      <div>
        <div class="v-rtitle">Invalid Code</div>
        <div class="v-rmeta">This product may not be genuine. We couldn't match <span>${escapeHtml(code)}</span> to any verified batch on file.</div>
      </div>
    </div>`;
}

// A failed lookup (network/config problem) is NOT the same as an
// invalid code — never tell a customer their real product looks
// fake just because the request itself failed.
function renderError() {
  vResult.innerHTML = `
    <div class="v-rcard warn">
      <div class="v-ricon">!</div>
      <div>
        <div class="v-rtitle">Couldn't Check This Code</div>
        <div class="v-rmeta">Something went wrong reaching our verification service. Please try again in a moment, or contact support if this keeps happening.</div>
      </div>
    </div>`;
}

function renderConfigMissing() {
  vResult.innerHTML = `
    <div class="v-rcard warn">
      <div class="v-ricon">!</div>
      <div>
        <div class="v-rtitle">Verification Not Configured Yet</div>
        <div class="v-rmeta">Add your Supabase URL and anon key near the top of script.js (search for SUPABASE_URL) to activate this feature.</div>
      </div>
    </div>`;
}

// ─── 4. Main lookup ─────────────────────────────────────────────
async function runVerification() {
  if (isChecking) return;
  const code = (vInput.value || '').trim();

  if (!code) { vResult.innerHTML = ''; return; }
  if (code.length > 64) { renderInvalid(code); return; }

  if (!_sb) { renderConfigMissing(); return; }

  isChecking = true;
  vBtn.classList.add('loading');
  vBtn.disabled = true;

  try {
    const { data, error } = await _sb.rpc('verify_product_code', { p_code: code });

    if (error) {
      console.error('verify_product_code error:', error);
      renderError();
    } else {
      const row = Array.isArray(data) ? data[0] : data;
      if (row && row.found) {
        renderAuthentic(row, code);
      } else {
        renderInvalid(code);
      }
    }
  } catch (err) {
    console.error('verify_product_code failed:', err);
    renderError();
  } finally {
    isChecking = false;
    vBtn.classList.remove('loading');
    vBtn.disabled = false;
  }
}

// ─── 5. Wire up events ──────────────────────────────────────────
if (vBtn) vBtn.addEventListener('click', runVerification);
if (vInput) {
  vInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runVerification();
  });
}


/* ══════════════════════════════════════════════════════════════
   PRODUCT DETAIL MODAL
   Compact cards in the grid only show image + name + category.
   Clicking a card opens this modal with the full description,
   quantity/purity meta, etc. The product image is *not* duplicated
   here — we just reuse the <img> already sitting in the clicked card.
══════════════════════════════════════════════════════════════ */
const PRODUCTS_META = {"bpc": {"name": "BPC-157 TB 500", "tag": "Regenerative Peptide Blend", "desc": "A synergistic peptide blend combining two extensively researched compounds. BPC-157 supports healing of muscles, tendons, ligaments, and the digestive system, while TB500 drives enhanced cellular repair, tissue regeneration, and improved mobility \u2014 making this combination a leading focus in recovery, performance, and longevity-focused research.", "meta": [["Peptides", "BPC-157 \u00b7 TB500"], ["Quantity", "5 mg"], ["Purity", "99%"]], "color": "#e8873a"}, "mots": {"name": "MOTS-c", "tag": "Mitochondrial Peptide", "desc": "A mitochondria-derived peptide recognized for its potential role in supporting cellular energy production, metabolic function, and overall longevity research. Widely studied for its influence on mitochondrial health, MOTS-c is believed to help regulate energy utilization, improve metabolic flexibility, and support physical performance at the cellular level. Research suggests MOTS-c may assist in enhancing glucose metabolism, improving insulin sensitivity, and supporting the body's natural response to metabolic stress \u2014 making it a growing area of interest in performance, weight management, and healthy aging research.", "meta": [["Pathways", "Metabolism \u00b7 Mitochondrial Function \u00b7 AMPK Activation"], ["Category", "Mitochondrial Peptide"], ["Quantity", "10 mg"]], "color": "#e03a3a"}, "tesa": {"name": "Tesamorelin", "tag": "Growth Hormone Secretagogue", "desc": "A growth hormone-releasing hormone (GHRH) analog widely studied for its ability to stimulate the body's natural production of growth hormone and IGF-1. Recognized for its potential to support fat metabolism, muscle preservation, and recovery processes, Tesamorelin has been researched for its role in promoting reductions in visceral fat, improving metabolic function, and supporting lean muscle maintenance through growth hormone signaling pathways. Research also highlights its potential in supporting sleep quality, cognitive function, and overall healthy aging through enhanced hormonal activity.", "meta": [["Pathways", "GHRH \u00b7 Growth Hormone \u00b7 IGF-1"], ["Category", "Growth Hormone Secretagogue"], ["Quantity", "10 mg"]], "color": "#6ea8c9"}, "ghrp": {"name": "GHRP-6 Acetate", "tag": "Growth Hormone Secretagogue Peptide", "desc": "A synthetic growth hormone secretagogue widely studied for its role in growth hormone release, recovery support, and metabolic function. GHRP-6 Acetate is recognized for its ability to stimulate the body's natural secretion of growth hormone through activation of the ghrelin receptor pathway. By supporting pulsatile growth hormone release, it has been investigated for its potential effects on tissue repair, recovery, body composition, and overall physiological resilience. Research also highlights its influence on appetite signaling and metabolic processes, making it a frequently explored compound within performance, wellness, and longevity-focused investigations.", "meta": [["Pathways", "Growth Hormone Release \u00b7 Ghrelin Receptor Activation \u00b7 Recovery Support \u00b7 Metabolic Function"], ["Category", "Growth Hormone Secretagogue Peptide"], ["Quantity", "10 mg"]], "color": "#4d72d9"}, "hcg": {"name": "HCG 5000iu", "tag": "Peptide Hormone", "desc": "A naturally occurring peptide hormone widely studied for its role in reproductive health, hormonal signaling, and endocrine function. Human Chorionic Gonadotropin (HCG) is recognized for its ability to stimulate key hormonal pathways that support testosterone production, fertility, and overall hormonal balance. By mimicking luteinizing hormone (LH), HCG helps promote testicular function and the maintenance of healthy hormone levels. Research also highlights its importance in preserving reproductive health, supporting endocrine recovery, and maintaining physiological function during periods of hormonal adjustment\u2014making it a widely utilized compound in clinical, wellness, and performance-focused protocols.", "meta": [["Pathways", "Hormonal Signaling \u00b7 Testosterone Production \u00b7 Reproductive Function \u00b7 Endocrine Support"], ["Category", "Peptide Hormone"], ["Quantity", "500 IU"]], "color": "#c0394d"}, "igf": {"name": "IGF-1 LR3", "tag": "Growth Factor Peptide", "desc": "A long-acting analog of Insulin-Like Growth Factor-1 (IGF-1), extensively studied for its role in cellular growth, tissue repair, and anabolic signaling. IGF-1 LR3 is engineered with an extended half-life, allowing for prolonged biological activity and sustained interaction with IGF-1 receptors throughout the body. Research has explored its potential to support muscle development, recovery processes, nutrient utilization, and cellular regeneration through activation of pathways involved in growth and protein synthesis. Its unique pharmacokinetic profile has made it a widely investigated compound in performance, recovery, and longevity-focused research.", "meta": [["Pathways", "IGF-1 Signaling \u00b7 Cellular Growth \u00b7 Protein Synthesis \u00b7 Tissue Recovery"], ["Category", "Growth Factor Peptide"], ["Quantity", "1 mg"]], "color": "#1e5ba8"}, "cjc": {"name": "CJC-1295 + Ipamorelin", "tag": "Growth Hormone Peptide Blend", "desc": "A synergistic peptide combination widely studied for its potential to support natural growth hormone production, recovery, and healthy aging. CJC-1295 and Ipamorelin work through complementary pathways to promote growth hormone release while supporting recovery, body composition, and overall metabolic function. This pairing has become a popular focus in performance, wellness, and longevity-oriented research due to its ability to enhance endogenous growth hormone signaling.", "meta": [["Pathways", "Growth Hormone Release \u00b7 Recovery Support \u00b7 Metabolic Function \u00b7 Healthy Aging"], ["Category", "Growth Hormone Peptide Blend"], ["Quantity", "5+5 mg"]], "color": "#a8a8a8"}, "pegmgf": {"name": "PEG-MGF", "tag": "Regenerative Research Peptide", "desc": "A modified peptide derivative of Mechano Growth Factor (MGF) designed with extended stability and circulation time. PEG-MGF has been studied for its potential role in supporting muscle recovery, cellular regeneration, and adaptive responses to physical stress. Research suggests it may influence pathways involved in tissue repair, muscle satellite cell activation, and recovery following intense training. Its prolonged activity profile has made it a subject of interest in regenerative medicine, performance science, and musculoskeletal research.", "meta": [["Pathways", "Muscle Recovery & Repair \u00b7 Satellite Cell Activation \u00b7 Tissue Regeneration \u00b7 Adaptive Growth Signaling"], ["Category", "Regenerative Research Peptide"], ["Quantity", "2 mg + 2 mg"]], "color": "#4a5568"}, "pt141": {"name": "PT-141 (Bremelanotide)", "tag": "Neuroregulatory Peptide", "desc": "A synthetic melanocortin receptor peptide studied for its influence on arousal, motivation, and neuroendocrine signaling. PT-141 works through central nervous system pathways distinct from traditional vascular-based approaches, making it a unique subject of research in sexual health and behavioral science. Studies suggest it may support libido, desire, and sexual function by modulating melanocortin receptors involved in reward, mood, and arousal processes. Its distinctive mechanism has made it a focus of investigation in neurobiology, sexual wellness, and peptide research.", "meta": [["Pathways", "Melanocortin Receptor Activation \u00b7 Neuroendocrine Signaling \u00b7 Arousal & Desire Regulation \u00b7 Central Nervous System Modulation"], ["Category", "Neuroregulatory Peptide"], ["Quantity", "10 mg"]], "color": "#8b3a8b"}, "ss31": {"name": "SS-31 (Elamipretide)", "tag": "Mitochondrial Support Peptide", "desc": "A mitochondria-targeting peptide studied for its potential role in supporting cellular energy production, mitochondrial function, and resilience against oxidative stress. SS-31 has been investigated for its ability to interact with mitochondrial membranes, helping maintain efficient energy generation and cellular performance. Research suggests it may support tissue health, recovery, and metabolic function by promoting mitochondrial integrity and reducing cellular stress. Its unique mechanism has made it a significant focus in longevity research, metabolic science, and studies of age-related cellular decline.", "meta": [["Pathways", "Mitochondrial Function & Integrity \u00b7 Cellular Energy Production (ATP) \u00b7 Oxidative Stress Reduction \u00b7 Cellular Resilience & Recovery"], ["Category", "Mitochondrial Support Peptide"], ["Quantity", "10 mg"]], "color": "#2d5a3d"}, "reta": {"name": "Retatrutide", "tag": "Featured Compound", "desc": "A triple-agonist peptide targeting GLP-1, GIP, and glucagon receptors \u2014 creating a powerful metabolic effect supporting significant fat loss, improved glycemic control, and potential muscle preservation. Clinical trials have shown weight reductions exceeding 20% within one year.", "meta": [["Pathways", "GLP-1 \u00b7 GIP \u00b7 GCG"], ["Cycle Length", "12\u201316 Weeks"], ["Clinical Results", "&gt;20% Reduction"]], "color": "#5cb870"}, "lcar": {"name": "L-Carnitine", "tag": "Metabolic Support Compound", "desc": "A naturally occurring amino acid derivative widely studied for its role in cellular energy production and metabolic health. L-Carnitine is recognized for its potential to support fatty acid transport, energy metabolism, and exercise recovery by facilitating the transport of long-chain fatty acids into the mitochondria for conversion into usable fuel. Research also highlights its potential in supporting cardiovascular health, cognitive function, and healthy aging \u2014 making it a widely regarded compound in sports nutrition, metabolic health, and longevity-focused investigations.", "meta": [["Pathways", "Fatty Acid Transport \u00b7 Mitochondrial Energy Production \u00b7 Cellular Metabolism"], ["Category", "Metabolic Support Compound"], ["Quantity", "500 mg"]], "color": "#9eb8d0"}, "aicar": {"name": "AICAR", "tag": "Metabolic Research Compound", "desc": "A research compound widely studied for its potential role in cellular energy regulation, metabolic function, and endurance support. AICAR is recognized for its ability to activate key pathways involved in energy metabolism, making it a subject of interest in performance, recovery, and longevity-focused research. Ongoing studies continue to explore its potential effects on metabolic efficiency, exercise adaptation, and cellular resilience.", "meta": [["Pathways", "Energy Metabolism \u00b7 AMPK Activation \u00b7 Endurance Support \u00b7 Cellular Function"], ["Category", "Metabolic Research Compound"], ["Quantity", "50 mg"]], "color": "#3a3a3a"}, "amino": {"name": "5-Amino-1MQ", "tag": "Metabolic Research Compound", "desc": "A small-molecule research compound studied for its potential role in cellular metabolism, energy regulation, and body composition pathways. 5-Amino-1MQ is recognized for its interaction with nicotinamide N-methyltransferase (NNMT), an enzyme associated with metabolic function and energy utilization. Research suggests it may influence pathways involved in fat metabolism, cellular energy balance, and metabolic efficiency. Its unique mechanism has made it a growing area of interest in metabolic research, healthy aging investigations, and body composition studies.", "meta": [["Pathways", "NNMT Inhibition \u00b7 Cellular Energy Regulation \u00b7 Fat Metabolism Support \u00b7 Metabolic Efficiency"], ["Category", "Metabolic Research Compound"], ["Quantity", "10 mg"]], "color": "#d97706"}, "vip": {"name": "VIP <span class=\"vip-exclusive\">Exclusive</span>", "tag": "Regulatory Neuropeptide", "desc": "A naturally occurring neuropeptide studied for its broad role in cellular communication, immune regulation, and neurological function. VIP has been investigated for its involvement in modulating inflammatory responses, supporting respiratory health, and maintaining normal nervous system signaling. Research suggests it may influence pathways related to immune balance, vasodilation, and tissue protection while contributing to overall cellular homeostasis. Its diverse biological functions have made it a subject of interest in immunology, neuroscience, and regenerative medicine research.", "meta": [["Pathways", "Immune System Modulation \u00b7 Neurotransmitter Signaling \u00b7 Inflammatory Response Regulation \u00b7 Cellular Protection & Homeostasis"], ["Category", "Regulatory Neuropeptide"], ["Quantity", "10 mg"]], "color": "#ffd700"}, "selank": {"name": "SELANK", "tag": "Cognitive Support Peptide", "desc": "A synthetic regulatory peptide studied for its potential role in supporting stress resilience, emotional balance, and cognitive performance. Selank has been investigated for its effects on neurotransmitter regulation, including pathways related to anxiety, focus, and mental clarity. Research suggests it may help promote a calm, balanced state without significant sedation while supporting memory, learning, and overall cognitive function. Its unique profile has made it a subject of interest in neuroscience, nootropic research, and investigations into stress adaptation and mental well-being.", "meta": [["Pathways", "Neurotransmitter Regulation \u00b7 Stress Response Modulation \u00b7 Cognitive Function & Memory \u00b7 Emotional Balance"], ["Category", "Cognitive Support Peptide"], ["Quantity", "10 mg"]], "color": "#2a9b9d"}, "semax": {"name": "SEMAX", "tag": "Cognitive Support Peptide", "desc": "A synthetic peptide derived from adrenocorticotropic hormone (ACTH) fragments, extensively studied for its potential role in cognitive performance, neuroprotection, and neurological resilience. Semax has been investigated for its influence on neurotrophic factors, neurotransmitter activity, and pathways associated with learning, memory, and mental clarity. Research suggests it may support cognitive function, focus, and adaptive responses to stress while promoting neuronal health. Its broad range of applications has made it a prominent subject in neuroscience, nootropic research, and neuroregenerative investigations.", "meta": [["Pathways", "Neurotrophic Factor Regulation \u00b7 Cognitive Function & Memory \u00b7 Neurotransmitter Modulation \u00b7 Neuroprotection & Neural Resilience"], ["Category", "Cognitive Support Peptide"], ["Quantity", "10 mg"]], "color": "#4338ca"}, "ghk": {"name": "GHK-Cu 100mg", "tag": "Copper Peptide (Tripeptide-1)", "desc": "A naturally occurring copper-binding peptide recognized for powerful regenerative and tissue-repair properties. Widely studied for stimulating collagen production, accelerating wound healing, and supporting cellular repair across dermatological, recovery, and longevity research.", "meta": [["Category", "Copper Peptide"], ["Quantity", "100 mg"], ["Key Benefits", "Regeneration \u00b7 Repair"]], "color": "#d966a0"}, "glut": {"name": "Glutathione", "tag": "Antioxidant Peptide", "desc": "A naturally occurring antioxidant compound widely recognized for its powerful role in cellular protection, detoxification, and overall wellness support. Found in nearly every cell of the body, glutathione defends against oxidative stress, supports immune function, and maintains healthy cellular activity. Research suggests it may contribute to improved skin appearance, enhanced recovery, reduced inflammation, and mitochondrial health \u2014 making it a highly regarded compound in anti-aging, detoxification, and performance-focused research.", "meta": [["Pathways", "Antioxidant Defense \u00b7 Detoxification \u00b7 Cellular Protection"], ["Category", "Antioxidant Peptide"], ["Quantity", "1500 mg"]], "color": "#c9a96e"}, "klow": {"name": "KLOW", "tag": "Regenerative Peptide Blend", "desc": "A multi-peptide blend designed to support recovery, tissue repair, and regenerative processes. KLOW combines BPC-157, TB-500, GHK-Cu, and KPV\u2014four extensively studied peptides recognized for their roles in collagen production, tissue remodeling, inflammatory balance, and cellular repair. Its multi-pathway approach has made it a popular compound in recovery, wellness, and longevity-focused research.", "meta": [["Pathways", "Tissue Repair \u00b7 Collagen Synthesis \u00b7 Angiogenesis \u00b7 Inflammatory Regulation"], ["Category", "Regenerative Peptide Blend"], ["Quantity", "80 mg (GHK-Cu 50 mg \u00b7 BPC-157 10 mg \u00b7 TB-500 10 mg \u00b7 KPV 10 mg)"]], "color": "#6b3fa0"}};

const _pModalOverlay = document.getElementById('pModalOverlay');
const _pModalImg     = document.getElementById('pModalImg');
const _pModalCat     = document.getElementById('pModalCat');
const _pModalName    = document.getElementById('pModalName');
const _pModalDesc    = document.getElementById('pModalDesc');
const _pModalMeta    = document.getElementById('pModalMeta');
let _pModalLastFocus = null;

function openProductModal(id) {
  const data = PRODUCTS_META[id];
  if (!data || !_pModalOverlay) return;

  const cardImg = document.querySelector(`.p-box[data-p="${id}"] img`);
  _pModalImg.src = cardImg ? cardImg.src : '';
  _pModalImg.alt = data.tag || data.name;

  _pModalCat.textContent  = data.tag || '';
  _pModalCat.style.color  = data.color || '';
  _pModalName.innerHTML   = data.name || '';
  _pModalDesc.textContent = data.desc || '';

  _pModalMeta.innerHTML = (data.meta || []).map(([label, value]) => `
    <div class="p-modal-mi">
      <p class="p-modal-ml">${label}</p>
      <p class="p-modal-mv">${value}</p>
    </div>
  `).join('');

  document.getElementById('pModal').style.setProperty('--pc', data.color || 'var(--accent)');

  _pModalLastFocus = document.activeElement;
  _pModalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (_lenis) _lenis.stop();
  document.getElementById('pModalClose').focus();
}

function closeProductModal() {
  if (!_pModalOverlay) return;
  _pModalOverlay.classList.remove('open');
  document.body.style.overflow = '';
  if (_lenis) _lenis.start();
  if (_pModalLastFocus) _pModalLastFocus.focus();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && _pModalOverlay && _pModalOverlay.classList.contains('open')) {
    closeProductModal();
  }
});

// Enter/Space activates a focused card (keyboard accessibility)
document.querySelectorAll('.p-box').forEach(box => {
  box.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      box.click();
    }
  });
});
