// custom_sub_gsap_typing.js
(function(){
  'use strict';

  // ====== 설정 ======
  const SUB_SELECTOR = '.sub_visual';
  const TIT_SELECTOR = '.sub_visual .sub_tit';
  const TYPE     = 100;   // 자모(또는 문자)당 타이핑 시간(ms)
  const PREBLINK = 900;   // 타이핑 시작 전 커서만 깜빡이는 시간(ms)
  const READY_WAIT = 8000;

  const hasHangul = !!(window.Hangul && typeof Hangul.disassemble === 'function');
  const wait = (ms)=>new Promise(r=>setTimeout(r, ms));

  // 중복 부팅 방지
  if (window.__subTypingBooted) return;
  window.__subTypingBooted = true;

  // ====== 유틸 ======
  function waitForEl(selector, {timeout=READY_WAIT, interval=60} = {}){
    const t0 = performance.now();
    return new Promise((resolve, reject)=>{
      (function poll(){
        const el = document.querySelector(selector);
        if (el) return resolve(el);
        if (performance.now() - t0 > timeout) return reject(new Error('timeout '+selector));
        setTimeout(poll, interval);
      })();
    });
  }

  function getSourceText(el){
    const t1 = (el.textContent || '').trim();
    if (t1) return t1;
    const t2 = (el.getAttribute('data-typing') || el.getAttribute('data-text') || '').trim();
    return t2;
  }

  async function waitText(el, timeout=2000){
    let t = getSourceText(el);
    if (t) return t;
    const t0 = performance.now();
    return new Promise(resolve=>{
      const obs = new MutationObserver(()=>{
        const txt = getSourceText(el);
        if (txt){ obs.disconnect(); resolve(txt); }
        else if (performance.now() - t0 > timeout){ obs.disconnect(); resolve(''); }
      });
      obs.observe(el, {childList:true, characterData:true, subtree:true, attributes:true});
      setTimeout(()=>{ obs.disconnect(); resolve(getSourceText(el)||''); }, timeout);
    });
  }

  // ====== 타이핑 ======
  async function startTyping(el){
    if (!el || el.dataset.typingInit === '1') return;
    el.dataset.typingInit = '1';

    // 원문 확보 (없으면 잠깐 대기)
    let text = getSourceText(el);
    if (!text) text = await waitText(el, 1500);
    if (!text) return;

    // 초기화: 텍스트를 채울 span만 생성
    el.textContent = '';
    const span = document.createElement('span');
    span.className = 'typing-text';
    el.appendChild(span);

    // 커서(::after) 켜기 → 프리블링크 → 타이핑
    el.setAttribute('data-typing-active', '1');
    await wait(PREBLINK);
    await typeInto(span, text);

    // 끝나도 커서는 유지하려면 그대로 두세요.
    // el.removeAttribute('data-typing-active'); // 끄고 싶을 때만
  }

  async function typeInto(span, finalText){
    const seg = ('Segmenter' in Intl) ? new Intl.Segmenter('ko', {granularity:'grapheme'}) : null;
    const clusters = seg ? [...seg.segment(finalText)].map(s=>s.segment) : [...finalText];

    let buffer = '';
    for (const cluster of clusters){
      if (hasHangul){
        for (const ch of Hangul.disassemble(cluster)){
          buffer = Hangul.assemble(Hangul.disassemble(buffer).concat(ch));
          span.textContent = buffer;
          await wait(TYPE);
        }
      } else {
        buffer += cluster;
        span.textContent = buffer;
        await wait(TYPE);
      }
    }
  }

  // ====== 스크롤 등장(간단버전: 80% 이상 add, 30% 이하 remove) ======
  let __revealInited = false;
  function initSubTextReveal(){
    if (__revealInited) return;
    __revealInited = true;

    const blocks = document.querySelectorAll('.sub_txt_sect .txt_wrap .txt');
    if (!blocks.length) return;

    // (선택) span에 인덱스 변수 자동 주입 (없어도 폴백 0으로 동작)
    blocks.forEach(block=>{
      block.querySelectorAll('span').forEach((s,i)=>{
        if (!s.style.getPropertyValue('--mo-txt-idx')) {
          s.style.setProperty('--mo-txt-idx', i);
        }
      });
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const ratio = entry.intersectionRatio;
        if (ratio >= 0.8) {
          entry.target.classList.add('is-active');
        } 
      });
    }, { threshold: Array.from({ length: 101 }, (_, i) => i / 100) });

    blocks.forEach(block => observer.observe(block));
  }

  // ====== GSAP 타임라인: sub_visual 펼치기 → 타이틀 등장 → 타이핑 → 스크롤등장 시작 ======
  async function boot(){
    await waitForEl(SUB_SELECTOR);
    await waitForEl(TIT_SELECTOR);

    const sub = document.querySelector(SUB_SELECTOR);
    const tit = document.querySelector(TIT_SELECTOR);

    if (!window.gsap){
      await startTyping(tit);
      initSubTextReveal(); // 타이핑 완료 후 시작
      return;
    }

    const tl = gsap.timeline({ defaults:{ ease:'power2.out' } });

    tl.set(sub, { transformOrigin:'50% 0%', scaleY:0, willChange:'transform' })
      .to(sub, { duration:0.8, scaleY:1 }, 0)
      .from(tit, { duration:0.5, y:30, opacity:0 }, '<0.1')
      .add(() => {
        // GSAP 콜백에서 async/await 사용
        (async () => {
          await startTyping(tit);
          initSubTextReveal(); // ✅ 타이핑 끝난 다음 시작
        })();
      });
  }

  // ====== 부팅 시퀀스 ======
  (function start(){
    let fired = false;
    const kick = ()=>{ if (fired) return; fired = true; boot().catch(console.warn); };

    document.addEventListener('includes:ready', kick, { once:true });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', kick, { once:true });
    } else {
      kick();
    }
    setTimeout(kick, 1500); // 안전망
  })();



  /* vision.html 내의 섹션 등장 */
  const section = document.querySelector('.sec_vision');
  const targets = section.querySelectorAll('.tit_wrap .sec_tit, .tit_wrap p');
  let played = false;

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { // 요소가 뷰포트에 들어왔을 때
        const top = window.scrollY + entry.target.getBoundingClientRect().top;

        // 부드럽게 섹션 top을 뷰포트 상단에 붙이기
        window.scrollTo({
          top,
          behavior: 'smooth'
        });

        if (!played) {
          played = true;
          gsap.fromTo(
            targets,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out', delay: 0.5 }
          );
        }
      } 
    });
  }, {
    threshold: 0.3
  });

  observer.observe(section);

  /* vision.html 내에 마수정 이미지의 border-radius 변경 액션 */
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".mission_box figure").forEach(fig => {
    gsap.to(fig, {
      borderRadius: "48px",
      ease: "none",
      scale: 1,
      scrollTrigger: {
        trigger: fig,          // 각 figure 자체를 trigger로 지정
        start: "top 70%",
        end: "top 40%",
        scrub: true
      }
    });
  });

})();
