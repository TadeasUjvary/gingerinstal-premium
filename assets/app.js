// Ginger Instal — Tier 3 (warm dark) — calm interactions
(function(){
  // Mobile nav
  const burger = document.querySelector('.burger');
  const links = document.querySelector('nav.links');
  if(burger && links){
    burger.addEventListener('click', ()=>{
      links.classList.toggle('open');
      burger.setAttribute('aria-expanded', links.classList.contains('open'));
    });
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: .12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Counters
  const counters = document.querySelectorAll('[data-count]');
  const co = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.max(1, Math.ceil(target/40));
      const t = setInterval(()=>{
        cur = Math.min(target, cur+step);
        el.textContent = cur + suffix;
        if(cur>=target) clearInterval(t);
      }, 32);
      co.unobserve(el);
    });
  }, { threshold: .5 });
  counters.forEach(c=>co.observe(c));

  // Lightbox for case studies
  const cases = document.querySelectorAll('.case');
  if(cases.length){
    const lb = document.createElement('div');
    lb.style.cssText = 'position:fixed;inset:0;background:rgba(26,20,16,.96);display:none;align-items:center;justify-content:center;z-index:200;cursor:zoom-out;padding:32px;backdrop-filter:blur(8px)';
    lb.innerHTML = '<img style="max-width:100%;max-height:100%;border-radius:8px;box-shadow:0 40px 80px rgba(0,0,0,.6)">';
    document.body.appendChild(lb);
    cases.forEach(c=>{
      c.addEventListener('click', ()=>{
        const img = c.querySelector('img');
        if(!img) return;
        lb.querySelector('img').src = img.src;
        lb.style.display = 'flex';
      });
    });
    lb.addEventListener('click', ()=>lb.style.display='none');
    document.addEventListener('keydown', e=>{ if(e.key==='Escape') lb.style.display='none'; });
  }

  // Multi-step form
  const ms = document.querySelector('.multistep');
  if(ms){
    const steps = ms.querySelectorAll('.step-content');
    const bars = ms.querySelectorAll('.progress .bar');
    let idx = 0;
    const setStep = (i)=>{
      steps.forEach((s,j)=>s.classList.toggle('active', j===i));
      bars.forEach((b,j)=>{
        b.classList.remove('active','done');
        if(j<i) b.classList.add('done');
        if(j===i) b.classList.add('active');
      });
      idx = i;
    };
    setStep(0);
    ms.addEventListener('click', (e)=>{
      if(e.target.matches('[data-next]')){
        e.preventDefault();
        if(idx < steps.length-1) setStep(idx+1);
      }
      if(e.target.matches('[data-prev]')){
        e.preventDefault();
        if(idx > 0) setStep(idx-1);
      }
    });
    const form = ms.querySelector('form');
    if(form){
      form.addEventListener('submit', e=>{
        e.preventDefault();
        ms.innerHTML = '<div style="text-align:center;padding:80px 20px"><div style="font-size:4rem;color:var(--orange);margin-bottom:24px;font-family:Fraunces,serif;font-style:italic">✓</div><h3 style="font-family:Fraunces,serif;font-size:2rem;font-weight:400;color:var(--text);margin-bottom:12px">Poptávka odeslána</h3><p style="color:var(--text-2)">Ozveme se vám do 24 hodin. Pro akutní havárii volejte +420 725 745 882.</p></div>';
      });
    }
  }

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length<=1) return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });
})();
