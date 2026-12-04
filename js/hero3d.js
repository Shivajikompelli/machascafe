/* =========================================================
   Hero 3D Multi-Plane Stage — Smooth Spring Parallax,
   Scroll Z-Separation & Auto-Cycling Reel Transitions
   ========================================================= */
(function () {
  const stage = document.getElementById("heroStage");
  const reelCard = document.getElementById("heroReelCard");
  const reelMedia = document.getElementById("heroReelMedia");
  const videoA = document.getElementById("heroVideoA");
  const videoB = document.getElementById("heroVideoB");
  const titleEl = document.getElementById("heroReelTitle");
  const subEl = document.getElementById("heroReelSub");
  const soundBtn = document.getElementById("heroSoundBtn");
  const progressBar = document.getElementById("heroProgressBar");
  const reels = (window.SITE && window.SITE.heroReels) || [];

  if (!stage || !reels.length || !videoA || !videoB) {
    window.hero3d = { intro() {}, pause() {}, resume() {} };
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const planes = [...stage.querySelectorAll("[data-depth]")];
  const videos = [videoA, videoB];

  const AUTO_DURATION = 5.5;
  let activeSlot = 0;
  let currentIdx = 0;
  let stageVisible = true;
  let isHoveringReel = false;
  let isModalPaused = false;
  let progressTween = null;
  let fallbackTimer = null;

  const activeVideo = () => videos[activeSlot];

  /* ---------- Synced Auto-Advance Progress & Cycle ---------- */
  function stopProgress() {
    if (progressTween) {
      progressTween.kill();
      progressTween = null;
    }
    if (fallbackTimer) {
      clearInterval(fallbackTimer);
      fallbackTimer = null;
    }
  }

  function startProgress() {
    stopProgress();
    if (reels.length < 2) return;
    if (window.gsap && progressBar && !reduced) {
      progressTween = gsap.fromTo(
        progressBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: AUTO_DURATION,
          ease: "none",
          onComplete: () => transitionToReel((currentIdx + 1) % reels.length)
        }
      );
      if (!stageVisible || isHoveringReel || isModalPaused || document.hidden) {
        progressTween.pause();
      }
    } else {
      fallbackTimer = setInterval(() => {
        if (stageVisible && !isHoveringReel && !isModalPaused && !document.hidden) {
          transitionToReel((currentIdx + 1) % reels.length);
        }
      }, AUTO_DURATION * 1000);
    }
  }

  function syncPlaybackState() {
    const cur = activeVideo();
    const shouldPlay = stageVisible && !isModalPaused && !document.hidden;
    if (cur) {
      if (shouldPlay) cur.play().catch(() => {});
      else cur.pause();
    }
    if (progressTween) {
      if (shouldPlay && !isHoveringReel) progressTween.resume();
      else progressTween.pause();
    }
  }

  /* ---------- Dual-Layer Transition Between Featured Reels ---------- */
  function transitionToReel(nextIdx) {
    const r = reels[nextIdx];
    if (!r || nextIdx === currentIdx) return;

    const prevSlot = activeSlot;
    const nextSlot = 1 - activeSlot;
    const outVid = videos[prevSlot];
    const inVid = videos[nextSlot];

    inVid.poster = r.poster;
    inVid.src = r.video;
    inVid.load();
    if (stageVisible && !isModalPaused && !document.hidden) {
      inVid.play().catch(() => {});
    }

    activeSlot = nextSlot;
    currentIdx = nextIdx;

    if (window.gsap && !reduced) {
      gsap.killTweensOf([outVid, inVid, titleEl, subEl, reelMedia]);

      outVid.classList.remove("is-front");
      inVid.classList.add("is-front");

      gsap.to(outVid, {
        yPercent: -12,
        scale: 0.92,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.65,
        ease: "power3.inOut",
        onComplete: () => {
          outVid.pause();
          gsap.set(outVid, { clearProps: "transform,filter" });
        }
      });

      gsap.fromTo(
        inVid,
        { yPercent: 18, scale: 1.12, opacity: 0, filter: "blur(3px)" },
        {
          yPercent: 0,
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.72,
          ease: "power3.out",
          clearProps: "filter"
        }
      );

      if (reelMedia) {
        gsap.fromTo(
          reelMedia,
          { scale: 0.985 },
          { scale: 1, duration: 0.55, ease: "power2.out" }
        );
      }

      if (titleEl && subEl) {
        gsap.to([titleEl, subEl], {
          y: -10,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            titleEl.textContent = r.title;
            subEl.textContent = r.subtitle;
            gsap.fromTo(
              [titleEl, subEl],
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.48, stagger: 0.05, ease: "power3.out" }
            );
          }
        });
      }
    } else {
      outVid.classList.remove("is-front");
      outVid.style.opacity = "0";
      outVid.pause();
      inVid.classList.add("is-front");
      inVid.style.opacity = "1";
      if (titleEl) titleEl.textContent = r.title;
      if (subEl) subEl.textContent = r.subtitle;
    }

    startProgress();
  }

  /* ---------- Open Active Hero Reel with Sound in Cinema Modal ---------- */
  function openCurrentWithSound() {
    const r = reels[currentIdx];
    if (r && typeof window.openReelModal === "function") {
      window.openReelModal({
        title: r.title,
        tag: r.subtitle,
        video: r.video,
        cover: r.poster,
        dishName: r.dishName,
        price: r.price
      });
    }
  }
  if (soundBtn) soundBtn.addEventListener("click", openCurrentWithSound);
  if (reelMedia) reelMedia.addEventListener("click", openCurrentWithSound);

  if (reelCard) {
    reelCard.addEventListener("pointerenter", () => {
      isHoveringReel = true;
      syncPlaybackState();
    });
    reelCard.addEventListener("pointerleave", () => {
      isHoveringReel = false;
      syncPlaybackState();
    });
  }

  document.addEventListener("visibilitychange", syncPlaybackState);

  /* ---------- 3D Multi-Plane Spring Parallax & Scroll Spread ---------- */
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let scrollP = 0;

  if (finePointer && !reduced) {
    window.addEventListener("pointermove", (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
  }

  window.addEventListener("scroll", () => {
    scrollP = Math.max(0, Math.min(window.scrollY / Math.max(window.innerHeight * 0.9, 1), 1));
  }, { passive: true });

  new IntersectionObserver(([entry]) => {
    stageVisible = entry.isIntersecting;
    syncPlaybackState();
  }, { threshold: 0.05 }).observe(stage);

  function tick() {
    requestAnimationFrame(tick);
    if (!stageVisible || reduced) return;

    cx += (tx - cx) * 0.075;
    cy += (ty - cy) * 0.075;

    const ry = cx * 8;
    const rx = -cy * 6;
    stage.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg)`;

    for (let i = 0; i < planes.length; i++) {
      const el = planes[i];
      const depth = Number(el.dataset.depth || 0);
      const px = cx * (depth * 0.24);
      const py = cy * (depth * 0.18);
      const zSpread = depth + scrollP * (depth > 0 ? 45 : -25);
      el.style.transform = `translate3d(${px}px, ${py}px, ${zSpread}px)`;
    }
  }
  tick();
  startProgress();

  window.hero3d = {
    intro() {
      if (window.gsap && !reduced) {
        gsap.from(".hero-reel", { y: 24, opacity: 0, duration: 0.85, ease: "power3.out" });
        gsap.from(".hero-card", { y: 28, opacity: 0, duration: 0.8, stagger: 0.09, delay: 0.15, ease: "power2.out" });
      }
    },
    pause() {
      isModalPaused = true;
      syncPlaybackState();
    },
    resume() {
      isModalPaused = false;
      syncPlaybackState();
    }
  };
})();
