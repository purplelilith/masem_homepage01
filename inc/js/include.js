// include.js (nested includes supported)

(function () {
  /**
   * 현재 페이지 경로와 anchor href를 비교해 활성 링크에 .active 부여
   */
  function markActiveLinks(root = document) {
    const current = new URL(location.href);
    const norm = (s) => s.replace(/\/index\.html?$/, "/");
    root.querySelectorAll("a[href]").forEach((a) => {
      try {
        const link = new URL(a.getAttribute("href"), location.origin);
        if (norm(link.pathname) === norm(current.pathname)) {
          a.classList.add("active");
        }
      } catch {
        /* ignore malformed href */
      }
    });
  }

  /**
   * 한 개의 data-include 요소를 처리 (fetch → innerHTML 세팅 → data-include 제거)
   */
  async function includeOnce(el, { cache = "no-cache" } = {}) {
    const url = el.getAttribute("data-include");
    if (!url) return;

    try {
      const res = await fetch(url, { cache, credentials: "same-origin" });
      if (!res.ok) throw new Error(res.status + " " + res.statusText);

      const html = await res.text();
      el.innerHTML = html;
      el.removeAttribute("data-include");
    } catch (err) {
      console.error("include error:", err);
      el.innerHTML = "<!-- include load failed -->";
      el.removeAttribute("data-include");
    }
  }

  /**
   * 문서(또는 특정 루트) 내의 모든 data-include를
   * 더 이상 없을 때까지 반복 처리 (중첩 include 지원)
   */
  async function processIncludes(root = document, options = {}) {
    // 루프: 이번 턴에 발견된 include들을 모두 처리 → 처리 결과로 새로 생긴 include가 있으면 다음 턴에서 또 처리
    while (true) {
      const targets = Array.from(root.querySelectorAll("[data-include]"));
      if (targets.length === 0) break;

      // 병렬 처리
      await Promise.all(targets.map((el) => includeOnce(el, options)));
    }

    // 모든 include 완료 후 활성 링크 표시
    markActiveLinks(root);
  }

  // DOMContentLoaded 시 자동 실행
  document.addEventListener("DOMContentLoaded", () => {
    processIncludes(document, { cache: "no-cache" });
  });

  // 필요시 전역으로도 접근 가능하게 노출 (옵션)
  window.Include = {
    process: processIncludes,
    markActive: markActiveLinks,
  };
})();
