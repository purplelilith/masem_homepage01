document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // 좌우 드리프트(구름 흔들림)
  function driftRight(sel, amp=300, dur=5){
    gsap.to(sel, { x: `+=${amp}`, duration: dur, ease:"sine.inOut", yoyo:true, repeat:-1, overwrite:false });
  }
  function driftLeft(sel, amp=400, dur=5){
    gsap.to(sel, { x: `-=${amp}`, duration: dur, ease:"sine.inOut", yoyo:true, repeat:-1, overwrite:false });
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const islandMoving = gsap.timeline();

  // 1) 배경: 아래→위 + 투명→컬러
  islandMoving.fromTo(".main_sky .bg",
    { y: 40, opacity: 0, filter: "saturate(0) blur(2px)" },
    { y: 0, opacity: 1, filter: "saturate(1) blur(0px)", duration: reduce ? 0.01 : 1.6, ease: "power3.out" }
  )

  // 2) .main_video (네가 준 흐름 그대로)
  .from(".main_video", {
    y: 100,
    ease: "none",
    opacity: 0,
    duration:0.8
  }, "-=1")
  .to(".main_video", {
    y: -20,
    duration: 1.5,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  })

  .fromTo(".main_visual .title", 
    {y:300, opacity:0},
    {y:150, opacity:1, duration:1.5, ease:"power2.out"}
  )

  // 3) 구름: 측면 등장 후 드리프트 시작
  .fromTo(".main_sky .cloud_right",
    { x: 300, opacity: 0 },
    {
      x: 0, opacity: 0.8, duration: reduce ? 0.01 : 2, ease: "power2.out",
      immediateRender: false,
      onComplete: () => { if(!reduce) driftRight(".main_sky .cloud_right", 320, 5.2); }
    },
    "-=2.3"
  )
  .fromTo(".main_sky .cloud_left",
    { x: -200, opacity: 0 },
    {
      x: 0, opacity: 0.8, duration: reduce ? 0.01 : 2, ease: "power2.out",
      immediateRender: false,
      onComplete: () => { if(!reduce) driftLeft(".main_sky .cloud_left", 260, 4.2); }
    },
    "-=1.3"
  )
  .call(() => {
    if(!reduce){
      driftRight(".main_sky .cloud_right", 28, 2.6);
      driftLeft(".main_sky .cloud_left", 22, 2.9);
    }
  });




  
  
  gsap.fromTo(".masujung",
      {
        // 요소 높이 + 여유분만큼 아래에서 시작(점프 없음)
        y: (i, el) => el.offsetHeight + 80
      },
      {
        y: 0,                 // CSS top 위치에 정확히 안착
        ease: "none",
        scrollTrigger: {
          trigger: ".section01",
          start: "top bottom", // 섹션 상단이 뷰포트 하단에 닿을 때 시작
          end:   "top top",    // 섹션 상단이 뷰포트 상단에 닿을 때 종료(=화면 가득)
          scrub: true,
          invalidateOnRefresh: true
          // markers: true
        }
      }
    );


/* 버블 말풍선 등장 */
 const bubble = gsap.timeline({
    scrollTrigger: {
      trigger: ".sec01_bubble",
      start: "top 75%",
      once: true
    }
  });

  // 1) 아래에서 위로 등장
  bubble.from(".sec01_bubble li", {
    y: 70,
    opacity: 0,
    scale: 0.96,
    ease: "power3.out",
    duration: 0.9,
    stagger: { each: 0.8 },
    overwrite: "auto"      // 같은 속성 충돌 방지
  });

  bubble.to(".sec01_bubble li", {
  keyframes: [
    // 채우기: 아래(100%)에서 위로 0→100%
    { "--fillH": "100%", duration: 0.5, ease: "power2.out", backgroundPosition: "0 100%", color: "#ffffff" },
    // 앵커를 '위'로 즉시 전환(이후 줄일 때 아래→위로 걷히는 느낌)
    { backgroundPosition: "0 0", duration: 0 },
    // 걷어내기: 위 앵커에서 100%→0% (아래에서 위로 원상복귀)
    { "--fillH": "0%", duration: 0.5, ease: "power2.in", color:'var(--black01)' }
  ],
  stagger: { each: 0.8 }
}, "<"); // "<" = 위 from과 동시에 시작


  // 2) 등장 끝난 뒤, 미세 플로팅 시작 (baseline=0에서 동작)
  bubble.add(() => {
    gsap.to(".sec01_bubble li", {
      y: 16,                 // 기준점 위아래로 살짝
      yoyo: true,
      repeat: -1,
      duration: 2.2,
      ease: "sine.inOut",
      stagger: { each: 0.15 },
      overwrite: "auto",
      scrollTrigger: {
        trigger: ".sec01_bubble",
        start: "top 75%",
        toggleActions: "play pause resume pause"
      }
    });
  });


  /* 섹션 2 등장 */
  const sec02 = gsap.timeline({
    scrollTrigger: {
      trigger: ".section02",
      start: "top 70%",
      once: true
    }
  });
  sec02.from(".section02 .bg", {opacity:0, y:50})

  gsap.to(".sec02_title p", {
    clipPath: "inset(0% 0% 0% 0%)",    // 아래->위로 완전히 열기
    duration: 1,
    ease: "power2.out",
    stagger: 0.6,                      // 한 줄씩 순차 등장
    y: 0, opacity: 1,
    scrollTrigger: {
      trigger: ".sec02_title",
      start: "top 30%",                 
      toggleActions: "play none none none", 
    }
  });




gsap.registerPlugin(ScrollTrigger);

/* ===================== 초기 설정 ===================== */
gsap.set([".magic_pot", ".magic_pot_wrap"], { autoAlpha: 0 });
gsap.set(".magic_pot", { transformOrigin: "50% 50%" });

const pot     = document.querySelector(".magic_pot");
const wrapper = document.querySelector(".magic_pot_wrap");
const sec2    = document.querySelector(".section02");
const sec3    = document.querySelector(".section03");

const FINAL = { topVh: 75, leftVw: 50 }; // 최종 위치 (vh/vw)
let toFinal = { x: 0, y: 0 };

/* ===================== 위치 벡터 재계산 ===================== */
function recalc() {
  // 측정 안정화
  gsap.set(pot, { x: 0, y: 0, scale: 1 });

  const rect  = pot.getBoundingClientRect();
  const curCX = rect.left + rect.width  / 2;
  const curCY = rect.top  + rect.height / 2;

  const finalCX = window.innerWidth  * (FINAL.leftVw / 100);
  const finalCY = window.innerHeight * (FINAL.topVh  / 100);

  toFinal.x = Math.round(finalCX - curCX);
  toFinal.y = Math.round(finalCY - curCY);
}
recalc();

/* ===================== 스크럽용 타임라인(섹션2→3 진입까지) ===================== */
// 진행도 = 포즈 (ease: none)
const tlMagicPot = gsap.timeline({ defaults: { ease: "none", force3D: true } })
  .to(pot, {
    x: () => toFinal.x,
    y: () => toFinal.y,
    scale: 1.5,
    duration: 0.85
  })
  .to({}, { duration: 0.15 }); // 끝자락 유지

/* 표시/숨김 */
const showPot = () => gsap.to([pot, wrapper], { autoAlpha: 1, duration: 0.2, ease: "power2.out", overwrite: "auto" });
const hidePot = () => gsap.to([pot, wrapper], { autoAlpha: 0, duration: 0.25, ease: "power2.out", overwrite: "auto" });

/* ===================== ST #1: 섹션2 → 섹션3 진입까지 스크럽 ===================== */
ScrollTrigger.getById?.("potScrub")?.kill();
const stPot = ScrollTrigger.create({
  id: "potScrub",
  trigger: sec2,
  start: "top top",
  endTrigger: sec3,
  end: "top top",
  animation: tlMagicPot,
  scrub: 0.6,
  invalidateOnRefresh: true,
  onRefresh(self) {
    recalc();
    tlMagicPot.invalidate();
    tlMagicPot.progress(self.progress).pause();
    gsap.set([pot, wrapper], { autoAlpha: self.progress > 0 ? 1 : 0 });
  },
  onEnter: showPot,
  onEnterBack: showPot,
  onLeaveBack: hidePot,  // 위로 되감아 시작점 벗어날 때만 숨김
  // markers: true
});

/* ===================== ST #2: 섹션3 내부에서 ‘같이’ 올라가게 (재부모화 X) ===================== */
ScrollTrigger.getById?.("potStick")?.kill();

function setStickY(self) {
  // 섹션3 높이만큼 위로 이동시키면, 섹션3과 함께 사라짐
  const h = sec3.offsetHeight;
  const y = -self.progress * h;        // 0 → -sec3Height
  // wrapper(고정 래퍼)를 위로 번역. pot 자체 트랜스폼과 별개 트랙이라 충돌 없음.
  gsap.set(wrapper, { y });
}

const stStick = ScrollTrigger.create({
  id: "potStick",
  trigger: sec3,
  start: "top top",
  end: "bottom top",
  scrub: 0.6,
  onUpdate: setStickY,
  onRefresh: setStickY,   // 새로고침/리사이즈 시 즉시 위치 보정
  // 가시성은 ST#1이 관리. 필요시 아래 라인 해제하여 섹션3 범위 진입 시 보이게 강제:
  // onEnter: showPot, onEnterBack: showPot, onLeave: hidePot,
  // markers: true
});

/* ===================== 첫 프레임 강제 보정 ===================== */
function forcePoseFromScroll() {
  if (!sec2 || !sec3) return;

  const docTop  = window.scrollY || window.pageYOffset;
  const sec2Top = sec2.getBoundingClientRect().top + docTop;
  const sec3Top = sec3.getBoundingClientRect().top + docTop;

  const raw = (docTop - sec2Top) / (sec3Top - sec2Top);
  const p   = Math.max(0, Math.min(1, raw)); // 0..1

  // ST#1 진행도에 맞춰 포즈 세팅
  recalc();
  tlMagicPot.invalidate();
  tlMagicPot.progress(p).pause();
  gsap.set([pot, wrapper], { autoAlpha: p > 0 ? 1 : 0 });

  // ST#2 (섹션3 내부) 위치 즉시 보정
  // 현재 섹션3의 진행도 계산: 0(진입)~1(완료)
  const sec3Raw = (docTop - sec3Top) / Math.max(1, sec3.offsetHeight);
  const sec3Prog = Math.max(0, Math.min(1, sec3Raw));
  gsap.set(wrapper, { y: -sec3Prog * sec3.offsetHeight });
}
forcePoseFromScroll();

/* ===================== 이벤트 훅 ===================== */
ScrollTrigger.addEventListener("refreshInit", () => gsap.set([pot, wrapper], { autoAlpha: 0 }));
ScrollTrigger.addEventListener("refresh",     () => forcePoseFromScroll());
window.addEventListener("load",   () => ScrollTrigger.refresh());
window.addEventListener("resize", () => ScrollTrigger.refresh());




/* ===================== section03 타이틀 와이프 ===================== */
gsap.set(".section03 .title p", {
  clipPath: "inset(100% 0% 0% 0%)",
  y: 8,
  opacity: 0
});
gsap.to(".section03 .title p", {
  clipPath: "inset(0% 0% 0% 0%)",
  y: 0,
  opacity: 1,
  duration: 1,
  ease: "power2.out",
  stagger: 0.6,
  scrollTrigger: {
    trigger: ".section03 .title",
    start: "top 70%",
    toggleActions: "play none none none"
  }
});

/* ===================== 변형하는 물방울: drop → star → sparkle ===================== */
(() => {
  const path = document.getElementById("morphPath");
  const g1 = document.getElementById("g1");
  const g2 = document.getElementById("g2");
  if (!path || !g1 || !g2) return;

  // utils (간단 인라인)
  const mix=(a,b,t)=>a+(b-a)*t, mixP=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)];
  function splitCubic(p0,p1,p2,p3,t){const a=mixP(p0,p1,t),b=mixP(p1,p2,t),c=mixP(p2,p3,t),d=mixP(a,b,t),e=mixP(b,c,t),f=mixP(d,e,t);return[{p0,p1:a,p2:d,p3:f},{p0:f,p1:e,p2:c,p3}]}
  function splitAtTs(p0,p1,p2,p3,ts){const T=ts.slice().sort((x,y)=>x-y);let seg={p0,p1,p2,p3},prev=0,out=[];for(const t of T){const localT=(t-prev)/(1-prev);const [L,R]=splitCubic(seg.p0,seg.p1,seg.p2,seg.p3,localT);out.push(L);seg=R;prev=t}out.push(seg);return out}
  function expandToC10(d,pattern=[3,2,3,2]){const nums=d.match(/-?\d*\.?\d+/g).map(Number);const Mx=nums[0],My=nums[1];const segs=[];let p0=[Mx,My];for(let i=0;i<4;i++){const idx=2+i*6;const p1=[nums[idx],nums[idx+1]],p2=[nums[idx+2],nums[idx+3]],p3=[nums[idx+4],nums[idx+5]];const n=pattern[i];const ts=n===3?[1/3,2/3]:[0.5];const pcs=splitAtTs(p0,p1,p2,p3,ts);segs.push(...pcs);p0=p3}let out=`M${Mx} ${My}`;for(const s of segs){out+=` C${s.p1[0]} ${s.p1[1]}, ${s.p2[0]} ${s.p2[1]}, ${s.p3[0]} ${s.p3[1]}`}return out+" Z"}
  function roundedPathFromPoints(points,k=0.36){const N=points.length,ends=[];for(let i=0;i<N;i++){const a=points[i],b=points[(i+1)%N];ends.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}let d=`M${ends[0][0]} ${ends[0][1]}`;for(let i=0;i<N;i++){const ctrl=points[(i+1)%N],end=ends[(i+1)%N];d+=` C${ctrl[0]} ${ctrl[1]}, ${ctrl[0]} ${ctrl[1]}, ${end[0]} ${end[1]}`}return d+" Z"}
  function roundedStarPathCubic(cx,cy,R=150,r=85,k=0.38){const N=10,v=[];for(let i=0;i<N;i++){const rad=i%2===0?R:r,ang=-Math.PI/2+(i*2*Math.PI)/N;v.push([cx+rad*Math.cos(ang),cy+rad*Math.sin(ang)])}return roundedPathFromPoints(v,k)}

  // shapes
  const D_DROP4="M200 50 C265 80, 330 150, 330 210 C330 300, 255 350, 200 350 C145 350, 70 300, 70 210 C70 150, 135 80, 200 50 Z";
  const D_DROP=expandToC10(D_DROP4);
  const D_STAR=roundedStarPathCubic(200,200,150,88,0.40);

  // concave diamond (더 오목)
  const D_SPARKLE4 =
    "M200 50 C235 135, 315 185, 340 200 " +
    "C315 215, 235 265, 200 350 " +
    "C165 265, 85 215, 60 200 " +
    "C85 185, 165 135, 200 50 Z";
  const D_SPARKLE=expandToC10(D_SPARKLE4);

  // start
  const pathEl = document.getElementById("morphPath");
  pathEl.setAttribute("d", D_DROP);

  // gradient theme
  const themes={ drop:["#57dfff","#2b56fd"], star:["#ffd66e","#ff9f1c"], spark:["#D9C7FF","#FFC6E6"] };
  function setTheme(a,b,dur=0.8){
    gsap.to("#g1",{ attr:{ "stop-color": a }, duration: dur, ease: "sine.inOut" });
    gsap.to("#g2",{ attr:{ "stop-color": b }, duration: dur, ease: "sine.inOut" });
  }
  setTheme(...themes.drop, 0);

  // timeline
  const DUR=2, HOLD=0.8;
  const tl=gsap.timeline({ repeat:-1, defaults:{ ease:"sine.inOut" }});
  tl
    .add(() => setTheme(...themes.star, DUR))
    .to(pathEl, { duration: DUR, attr: { d: D_STAR } })
    .to(pathEl, { duration: HOLD })

    .add(() => setTheme(...themes.spark, DUR))
    .to(pathEl, { duration: DUR, attr: { d: D_SPARKLE } })
    .to(pathEl, { duration: HOLD })

    .add(() => setTheme(...themes.drop, DUR))
    .to(pathEl, { duration: DUR, attr: { d: D_DROP } })
    .to(pathEl, { duration: HOLD });
})();

/* ===================== 레이아웃 변화 대응 ===================== */
ScrollTrigger.addEventListener("refreshInit", recalc);
window.addEventListener("load",   () => ScrollTrigger.refresh()); // 새로고침 시 진행도 즉시 반영
window.addEventListener("resize", () => ScrollTrigger.refresh());





  /* main-swiper 설정 */
  const banner = new Swiper('.swiper_sec02', {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    autoplay: { delay: 2500, disableOnInteraction: false },
    speed: 600,
    preloadImages: false,
    lazy: { loadPrevNext: true, loadOnTransitionStart: true },
    observer: true,
    observeParents: true,
    updateOnWindowResize: true,

    breakpoints: {
      768: {  // ≥768px (태블릿)
        slidesPerView: 1.5,
        spaceBetween: 16,
        speed: 600
      },
      1200: { // ≥1024px (데스크탑)
        slidesPerView: 2.5,
        spaceBetween: 24
      }
    }
  });

  // 탭 전환 시 자동재생 일시정지/재개 (가시성 API)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) banner.autoplay.stop();
    else banner.autoplay.start();
  });

  // 사용자 접근성: 시스템 ‘감소된 모션’ 설정 존중
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    banner.autoplay.stop();
  }

  /*  main-swiper 설정 끝 */








  // 이미지/영상 로드 이후 레이아웃 변화 대응
  window.addEventListener("load", () => ScrollTrigger.refresh());
});