/* RHEON — micro interactions */

(function () {
  // Scroll reveal via IntersectionObserver
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Animate hero ring (phone) stroke
  const ring = document.querySelector(".phone-ring .ring-fg");
  if (ring) {
    const len = ring.getTotalLength();
    ring.style.strokeDasharray = `${len}`;
    ring.style.strokeDashoffset = `${len}`;
    requestAnimationFrame(() => {
      ring.style.transition = "stroke-dashoffset 2.4s cubic-bezier(.2,.7,.1,1) 0.7s";
      ring.style.strokeDashoffset = `${len * 0.18}`; // ~82%
    });
  }
  const ring2 = document.querySelector(".phone-ring .ring-fg-2");
  if (ring2) {
    const len = ring2.getTotalLength();
    ring2.style.strokeDasharray = `${len}`;
    ring2.style.strokeDashoffset = `${len}`;
    requestAnimationFrame(() => {
      ring2.style.transition = "stroke-dashoffset 2.4s cubic-bezier(.2,.7,.1,1) 0.9s";
      ring2.style.strokeDashoffset = `${len * 0.38}`;
    });
  }

  // Animate big metric ring
  const metricArc = document.querySelector(".metric-ring .ring-arc");
  const metricArc2 = document.querySelector(".metric-ring .ring-arc-2");
  function animateOnVisible(el, frac, delay) {
    if (!el) return;
    const len = el.getTotalLength();
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    const onIntersect = (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          requestAnimationFrame(() => {
            el.style.transition = `stroke-dashoffset 2.4s cubic-bezier(.2,.7,.1,1) ${delay}s`;
            el.style.strokeDashoffset = `${len * frac}`;
          });
          obs.unobserve(e.target);
        }
      });
    };
    const ob = new IntersectionObserver(onIntersect, { threshold: 0.25 });
    ob.observe(el.closest("section") || el);
  }
  animateOnVisible(metricArc, 0.13, 0.1); // 87%
  animateOnVisible(metricArc2, 0.32, 0.3); // 68%

  // Animate metric score number count-up
  const scoreEl = document.querySelector(".metric-ring .score");
  if (scoreEl) {
    const target = parseInt(scoreEl.dataset.value || "84", 10);
    const ob = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            let n = 0;
            const start = performance.now();
            const dur = 1600;
            const tick = (t) => {
              const k = Math.min(1, (t - start) / dur);
              const eased = 1 - Math.pow(1 - k, 3);
              const v = Math.round(eased * target);
              scoreEl.textContent = v;
              if (k < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    ob.observe(scoreEl);
  }

  // Parallax-ish drift for mesh blobs on mouse move (hero only, subtle)
  const hero = document.querySelector(".hero");
  if (hero) {
    const blobs = hero.querySelectorAll(".blob");
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      blobs.forEach((b, i) => {
        const f = (i + 1) * 10;
        b.style.translate = `${x * f}px ${y * f}px`;
      });
    });
  }
})();
