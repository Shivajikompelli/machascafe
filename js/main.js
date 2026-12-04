/* =========================================================
   Macha's Coffee & Kitchen — Real Media Interactions
   ========================================================= */
(function () {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = !!window.gsap;
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Live Open / Closed Status (10:00 – 22:30 IST) ---------- */
  const istMinutes = () => {
    const [h, m] = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata"
    }).format(new Date()).split(":").map(Number);
    return h * 60 + m;
  };

  function updateStatus() {
    const m = istMinutes();
    const open = 10 * 60;
    const close = 22 * 60 + 30;
    const el = $("#openStatus");
    const isOpen = m >= open && m < close;
    el.classList.toggle("is-open", isOpen);
    el.classList.toggle("is-closed", !isOpen);
    let label = isOpen ? "Open now · Till 10:30 PM" : "Closed · Opens 10:00 AM";
    if (isOpen && close - m <= 45) label = `Closing soon · ${close - m} min`;
    el.querySelector("b").textContent = label;
    el.title = label;
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- Image Fallback ---------- */
  const fallbackSVG = () => `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#ede6d9"/><text x="200" y="170" font-family="Georgia,serif" font-size="68" fill="#24351c" text-anchor="middle">M</text></svg>`
  )}`;
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && !img.dataset.fallback) {
      img.dataset.fallback = 1;
      img.src = fallbackSVG();
    }
  }, true);

  /* ---------- Render: Arched Horizontal Menu Gallery & Animations ---------- */
  const grid = $("#menuGrid");
  const menuPrev = $("#menuPrev");
  const menuNext = $("#menuNext");
  const menuTabsWrap = $("#menuTabs");
  const menuTabIndicator = $("#menuTabIndicator");
  const waLink = (text) => `https://wa.me/${S.phone}?text=${encodeURIComponent(text)}`;

  let activeCat = "coffee";
  let activeTabIdx = 0;
  let menuSwitchToken = 0;
  let menuVisible = false;
  let menuHover = false;
  let menuTouching = false;
  let menuManualUntil = 0;
  let menuGlideDir = 1;
  let menuLastTick = performance.now();
  let menuScrollPos = 0;
  let isMenuAutoScrolling = false;

  function updateMenuArrows() {
    if (!menuPrev || !menuNext || !grid) return;
    const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
    menuPrev.disabled = grid.scrollLeft <= 6;
    menuNext.disabled = maxScroll <= 6 || grid.scrollLeft >= maxScroll - 6;
  }

  function moveTabIndicator(tabEl, instant = false) {
    if (!menuTabsWrap || !menuTabIndicator || !tabEl) return;
    menuTabsWrap.classList.add("has-indicator");
    const x = tabEl.offsetLeft;
    const width = tabEl.offsetWidth;
    if (hasGsap && !reduced && !instant) {
      gsap.to(menuTabIndicator, {
        x,
        width,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto"
      });
    } else {
      menuTabIndicator.style.transform = `translate3d(${x}px, 0, 0)`;
      menuTabIndicator.style.width = `${width}px`;
    }
  }

  function animateMenuCardsIn(dir = 1) {
    if (!hasGsap || reduced) return;
    const cards = $$(".menu-card", grid);
    if (!cards.length) return;
    gsap.killTweensOf(cards);
    gsap.fromTo(
      cards,
      {
        x: dir * 60,
        y: 26,
        opacity: 0,
        scale: 0.92,
        rotateY: dir * 8,
        rotateZ: dir * 1.4
      },
      {
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1,
        rotateY: 0,
        rotateZ: 0,
        duration: 0.62,
        stagger: 0.055,
        ease: "power3.out",
        clearProps: "transform,opacity"
      }
    );

    const imgs = $$(".menu-card__img img", grid);
    gsap.fromTo(
      imgs,
      { scale: 1.14 },
      { scale: 1, duration: 0.75, stagger: 0.05, ease: "power2.out", clearProps: "transform" }
    );

    const metas = $$(".menu-card__body > *", grid);
    gsap.fromTo(
      metas,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.018, delay: 0.08, ease: "power2.out", clearProps: "transform,opacity" }
    );
  }

  function bindMenuCardInteractions() {
    $$(".menu-card", grid).forEach((card) => {
      const video = $("video", card);
      const imgWrap = $(".menu-card__img", card);
      const img = $("img", imgWrap);

      card.addEventListener("pointerenter", () => {
        if (video) {
          if (!video.src) video.src = video.dataset.src;
          video.classList.add("is-playing");
          video.play().catch(() => {});
        }
        if (finePointer && !reduced && hasGsap) {
          card.classList.add("is-tilting");
          gsap.to(card, { y: -8, duration: 0.35, ease: "power2.out", overwrite: "auto" });
        }
      });

      if (finePointer && !reduced && hasGsap) {
        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          gsap.to(card, {
            rotateY: nx * 10,
            rotateX: -ny * 8,
            y: -8,
            duration: 0.32,
            ease: "power2.out",
            overwrite: "auto"
          });
          if (img) {
            gsap.to(img, {
              x: -nx * 10,
              y: -ny * 8,
              scale: 1.07,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto"
            });
          }
          if (imgWrap) {
            imgWrap.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
            imgWrap.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);
          }
        });
      }

      card.addEventListener("pointerleave", () => {
        if (video) {
          video.pause();
          video.classList.remove("is-playing");
        }
        card.classList.remove("is-tilting");
        if (finePointer && !reduced && hasGsap) {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            duration: 0.55,
            ease: "power3.out",
            overwrite: "auto"
          });
          if (img) {
            gsap.to(img, {
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: "power3.out",
              overwrite: "auto"
            });
          }
        }
      });
    });
  }

  function renderMenu(cat, dir = 1, animateIn = true) {
    activeCat = cat;
    const list = S.menu[cat] || [];
    grid.innerHTML = list.map((d, idx) => `
      <article class="menu-card">
        <div class="menu-card__img">
          <img src="${d.img}" alt="${d.name}" loading="lazy"${d.pos ? ` style="object-position:${d.pos}"` : ""} />
          ${d.reel ? `<video data-src="${d.reel}" muted loop playsinline preload="none"></video>` : ""}
        </div>
        <div class="menu-card__body">
          <span class="menu-card__num">${String(idx + 1).padStart(2, "0")}${d.tag ? ` · ${d.tag}` : ""}</span>
          <h3>${d.name}</h3>
          <p class="menu-card__desc">${d.desc}</p>
          <div class="menu-card__foot">
            <span class="dish__price">₹${d.price}</span>
            <div class="dish__actions">
              ${d.reel ? `<button type="button" class="dish__reel-btn" data-reel-src="${d.reel}" data-reel-cover="${d.img}" data-reel-title="${d.name}" data-reel-price="${d.price}">Reel</button>` : ""}
              <button type="button" class="dish__add" data-name="${d.name}" data-price="${d.price}" aria-label="Add ${d.name} to order">+ Add</button>
            </div>
          </div>
        </div>
      </article>`).join("");

    grid.scrollTo({ left: 0, behavior: "auto" });
    menuScrollPos = 0;
    menuGlideDir = 1;
    menuManualUntil = performance.now() + 900;
    requestAnimationFrame(updateMenuArrows);
    bindMenuCardInteractions();

    if (animateIn) animateMenuCardsIn(dir);
  }

  function switchMenuCategory(cat, nextIdx) {
    if (cat === activeCat) return;
    const dir = nextIdx >= activeTabIdx ? 1 : -1;
    activeTabIdx = nextIdx;
    const token = ++menuSwitchToken;
    const currentCards = $$(".menu-card", grid);

    if (hasGsap && !reduced && currentCards.length) {
      gsap.killTweensOf(currentCards);
      gsap.to(currentCards, {
        x: -dir * 42,
        y: -10,
        opacity: 0,
        scale: 0.94,
        rotateY: -dir * 7,
        duration: 0.24,
        stagger: 0.025,
        ease: "power2.in",
        onComplete: () => {
          if (token !== menuSwitchToken) return;
          renderMenu(cat, dir, true);
        }
      });
    } else {
      renderMenu(cat, dir, true);
    }
  }

  renderMenu("coffee", 1, false);

  const tabs = $$(".tab", menuTabsWrap);
  const syncActiveTabIndicator = () => {
    const activeTab = $(".tab.is-active", menuTabsWrap);
    if (activeTab) moveTabIndicator(activeTab, true);
  };
  requestAnimationFrame(syncActiveTabIndicator);
  window.addEventListener("resize", syncActiveTabIndicator);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncActiveTabIndicator);
  }

  tabs.forEach((t, idx) => t.addEventListener("click", () => {
    if (t.dataset.cat === activeCat) return;
    tabs.forEach((x) => {
      x.classList.toggle("is-active", x === t);
      x.setAttribute("aria-selected", x === t);
    });
    moveTabIndicator(t, false);
    switchMenuCategory(t.dataset.cat, idx);
  }));

  let lastMenuScroll = 0;
  let scrollSkewTimer;
  grid.addEventListener("scroll", () => {
    updateMenuArrows();
    if (!isMenuAutoScrolling) menuScrollPos = grid.scrollLeft;
    if (isMenuAutoScrolling || reduced || !hasGsap) return;
    const delta = grid.scrollLeft - lastMenuScroll;
    lastMenuScroll = grid.scrollLeft;
    const skew = Math.max(-2.4, Math.min(2.4, delta * 0.08));
    gsap.to($$(".menu-card", grid), {
      skewX: skew,
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto"
    });
    clearTimeout(scrollSkewTimer);
    scrollSkewTimer = setTimeout(() => {
      gsap.to($$(".menu-card", grid), {
        skewX: 0,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto"
      });
    }, 90);
  }, { passive: true });

  grid.addEventListener("pointerenter", () => { menuHover = true; });
  grid.addEventListener("pointerleave", () => {
    menuHover = false;
    menuScrollPos = grid.scrollLeft;
    menuManualUntil = performance.now() + 800;
  });
  grid.addEventListener("touchstart", () => { menuTouching = true; }, { passive: true });
  ["touchend", "touchcancel"].forEach((ev) => grid.addEventListener(ev, () => {
    menuTouching = false;
    menuScrollPos = grid.scrollLeft;
    menuManualUntil = performance.now() + 3500;
  }, { passive: true }));
  grid.addEventListener("wheel", () => {
    menuManualUntil = performance.now() + 3500;
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      menuVisible = entry.isIntersecting;
      if (menuVisible) menuLastTick = performance.now();
    }, { threshold: 0.05 }).observe(grid);
  } else {
    menuVisible = true;
  }

  (function menuAutoTick(now) {
    requestAnimationFrame(menuAutoTick);
    const dt = Math.min(0.05, Math.max(0, (now - menuLastTick) / 1000));
    menuLastTick = now;
    if (!menuVisible || reduced || menuHover || menuTouching || now <= menuManualUntil) return;

    const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
    if (maxScroll <= 4) return;

    menuScrollPos += menuGlideDir * dt * 42;
    if (menuScrollPos >= maxScroll) {
      menuScrollPos = maxScroll;
      menuGlideDir = -1;
      menuManualUntil = now + 700;
    } else if (menuScrollPos <= 0) {
      menuScrollPos = 0;
      menuGlideDir = 1;
      menuManualUntil = now + 700;
    }

    isMenuAutoScrolling = true;
    grid.scrollLeft = menuScrollPos;
    lastMenuScroll = grid.scrollLeft;
    isMenuAutoScrolling = false;
  })(performance.now());

  if (menuPrev && menuNext) {
    const scrollStep = () => {
      const card = $(".menu-card", grid);
      return card ? card.offsetWidth + 28 : 340;
    };
    menuPrev.addEventListener("click", () => {
      menuManualUntil = performance.now() + 3500;
      menuGlideDir = -1;
      grid.scrollBy({ left: -scrollStep(), behavior: "smooth" });
    });
    menuNext.addEventListener("click", () => {
      menuManualUntil = performance.now() + 3500;
      menuGlideDir = 1;
      grid.scrollBy({ left: scrollStep(), behavior: "smooth" });
    });
    window.addEventListener("resize", updateMenuArrows);
  }

  /* ---------- Interactive WhatsApp Order Bag ---------- */
  const bag = new Map();
  const bagBar = $("#bagBar");
  const bagCount = $("#bagCount");
  const bagTotal = $("#bagTotal");
  const bagModal = $("#bagModal");
  const bagItems = $("#bagItems");
  const bagModalTotal = $("#bagModalTotal");

  function openBagModal() {
    if (!bag.size) return;
    bagModal.classList.add("is-open");
    bagModal.setAttribute("aria-hidden", "false");
    lenis && lenis.stop();
  }
  function closeBagModal() {
    bagModal.classList.remove("is-open");
    bagModal.setAttribute("aria-hidden", "true");
    lenis && lenis.start();
  }

  function addToBag(name, price) {
    const cur = bag.get(name) || { name, price, qty: 0 };
    cur.qty += 1;
    bag.set(name, cur);
    renderBag();
  }

  function renderBag() {
    let count = 0;
    let total = 0;
    bag.forEach((item) => {
      count += item.qty;
      total += item.qty * item.price;
    });
    bagBar.hidden = count === 0;
    bagCount.textContent = count;
    bagTotal.textContent = `₹${total}`;
    bagModalTotal.textContent = `₹${total}`;
    bagItems.innerHTML = [...bag.values()].map((item) => `
      <div class="bag__row">
        <div class="bag__info">
          <b>${item.name}</b>
          <span>₹${item.price} each · ₹${item.price * item.qty}</span>
        </div>
        <div class="bag__qty">
          <button type="button" data-bag-op="-1" data-name="${item.name}" aria-label="Decrease ${item.name}">-</button>
          <span>${item.qty}</span>
          <button type="button" data-bag-op="1" data-name="${item.name}" aria-label="Increase ${item.name}">+</button>
        </div>
      </div>`).join("");
    if (count === 0 && bagModal.classList.contains("is-open")) closeBagModal();
  }

  grid.addEventListener("click", (e) => {
    const reelBtn = e.target.closest(".dish__reel-btn");
    if (reelBtn) {
      openReelModal({
        title: reelBtn.dataset.reelTitle,
        tag: "Kitchen & Bar Reel",
        video: reelBtn.dataset.reelSrc,
        cover: reelBtn.dataset.reelCover,
        dishName: reelBtn.dataset.reelTitle,
        price: Number(reelBtn.dataset.reelPrice)
      });
      return;
    }

    const btn = e.target.closest(".dish__add");
    if (!btn) return;
    addToBag(btn.dataset.name, Number(btn.dataset.price));
    if (hasGsap && !reduced) {
      gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.35, ease: "back.out(2.2)", overwrite: "auto" });
      if (bagBar && !bagBar.hidden) {
        gsap.fromTo(bagBar, { scale: 0.94 }, { scale: 1, duration: 0.38, ease: "back.out(2)", overwrite: "auto" });
      }
    }
    btn.textContent = "Added";
    btn.classList.add("is-added");
    clearTimeout(btn._addedTimer);
    btn._addedTimer = setTimeout(() => {
      btn.textContent = "+ Add";
      btn.classList.remove("is-added");
    }, 800);
  });

  bagItems.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bag-op]");
    if (!btn) return;
    const name = btn.dataset.name;
    const op = Number(btn.dataset.bagOp);
    const cur = bag.get(name);
    if (!cur) return;
    cur.qty += op;
    if (cur.qty <= 0) bag.delete(name);
    renderBag();
  });

  bagBar.addEventListener("click", openBagModal);
  $$("[data-bag-close]", bagModal).forEach((b) => b.addEventListener("click", closeBagModal));
  $("#bagClearBtn").addEventListener("click", () => {
    bag.clear();
    renderBag();
  });
  $("#bagSendBtn").addEventListener("click", () => {
    if (!bag.size) return;
    const mode = ($('input[name="bagMode"]:checked') || {}).value || "Dine-in (Open-air)";
    let total = 0;
    const lines = [...bag.values()].map((item) => {
      const sub = item.qty * item.price;
      total += sub;
      return `- ${item.qty}x ${item.name} — ₹${sub}`;
    });
    const text = `Hi Macha's! I'd like to place an order:\n\n${lines.join("\n")}\n\nOrder preference: ${mode}\nEstimated total: ₹${total}`;
    window.open(waLink(text), "_blank", "noopener");
  });

  /* ---------- Render: 3D Capsule Carousel + Live Caption & Depth Focus ---------- */
  const ring = $("#ring");
  const ringCaption = $("#ringCaption");
  const N = S.dining.length;
  ring.innerHTML = S.dining.map((item, i) => `
    <article class="ring__item" style="--i:${i}">
      <div class="ring__photo">
        <img src="${item.img}" alt="${item.caption}" loading="lazy" draggable="false" />
      </div>
      <div class="ring__body">
        <h4>${item.caption}</h4>
        <p>${item.sub}</p>
        <button type="button" class="ring__pill" data-ring-idx="${i}">View More &#8594;</button>
      </div>
    </article>`).join("");

  const ringItems = $$(".ring__item", ring);

  function layoutRing() {
    const w = ring.offsetWidth;
    const pad = window.innerWidth <= 600 ? 18 : 36;
    const radius = Math.round((w / 2) / Math.tan(Math.PI / N)) + pad;
    ringItems.forEach((el, i) => {
      el.style.transform = `rotateY(${(360 / N) * i}deg) translateZ(${radius}px)`;
    });
  }
  layoutRing();
  window.addEventListener("resize", layoutRing);

  let ringRot = 0;
  let ringVel = 0;
  let targetRot = null;
  let dragging = false;
  let ringHover = false;
  let dragDist = 0;
  let lastX = 0;
  let lastRingCapIdx = -1;
  const ringWrap = $("#ringWrap");

  ringWrap.addEventListener("pointerenter", () => { ringHover = true; });
  ringWrap.addEventListener("pointerleave", () => { ringHover = false; });

  ringWrap.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".ring__pill")) return;
    dragging = true;
    targetRot = null;
    dragDist = 0;
    lastX = e.clientX;
    ringWrap.setPointerCapture(e.pointerId);
  });
  ringWrap.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    dragDist += Math.abs(dx);
    ringVel = dx * 0.25;
    ringRot += ringVel;
  });
  ["pointerup", "pointercancel"].forEach((ev) => ringWrap.addEventListener(ev, () => { dragging = false; }));

  ringWrap.addEventListener("click", (e) => {
    if (dragDist > 6) return;
    const pill = e.target.closest(".ring__pill");
    if (!pill) return;
    const item = S.dining[Number(pill.dataset.ringIdx)];
    if (!item) return;
    openReelModal({
      title: item.caption,
      tag: item.sub || "Open-Air Courtyard",
      video: item.reel,
      cover: item.img
    });
  });

  const stepAngle = 360 / N;
  $("#ringPrev").addEventListener("click", () => {
    const base = targetRot !== null ? targetRot : Math.round(ringRot / stepAngle) * stepAngle;
    targetRot = base + stepAngle;
    ringVel = 0;
  });
  $("#ringNext").addEventListener("click", () => {
    const base = targetRot !== null ? targetRot : Math.round(ringRot / stepAngle) * stepAngle;
    targetRot = base - stepAngle;
    ringVel = 0;
  });

  (function spin() {
    if (!dragging) {
      if (targetRot !== null) {
        const diff = targetRot - ringRot;
        ringRot += diff * 0.14;
        if (Math.abs(diff) < 0.08) {
          ringRot = targetRot;
          targetRot = null;
        }
      } else {
        ringVel *= 0.92;
        ringRot += ringVel + (reduced || ringHover ? 0 : 0.1);
      }
    }
    ring.style.transform = `rotateX(-5deg) rotateY(${ringRot}deg)`;

    let bestI = 0;
    let bestCos = -Infinity;
    for (let i = 0; i < N; i++) {
      const c = Math.cos(((i * stepAngle + ringRot) * Math.PI) / 180);
      if (ringItems[i]) {
        ringItems[i].style.opacity = (0.45 + 0.55 * Math.max(0, (c + 1) / 2)).toFixed(3);
      }
      if (c > bestCos) {
        bestCos = c;
        bestI = i;
      }
    }
    if (bestI !== lastRingCapIdx && S.dining[bestI]) {
      lastRingCapIdx = bestI;
      ringCaption.textContent = S.dining[bestI].caption;
    }

    requestAnimationFrame(spin);
  })();

  /* ---------- Render: Real .mp4 Instagram Reels Cinema & Counter Perk ---------- */
  const handle = S.instagram;
  const profileURL = `https://www.instagram.com/${handle}/`;
  $("#instaHandle").textContent = "@" + handle;
  $("#instaFollow").href = profileURL;
  $("#instaBoostLink").href = profileURL;

  const copyTagBtn = $("#copyTagBtn");
  copyTagBtn.addEventListener("click", () => {
    const tag = copyTagBtn.dataset.tag;
    const done = () => {
      copyTagBtn.textContent = `Copied ${tag}`;
      clearTimeout(copyTagBtn._timer);
      copyTagBtn._timer = setTimeout(() => { copyTagBtn.textContent = `Copy ${tag}`; }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(tag).then(done).catch(done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = tag;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      ta.remove();
      done();
    }
  });

  const reelsStage = $("#reelsStage");
  const renderReelGroup = (dup = false) => `
    <div class="reels__group"${dup ? ' aria-hidden="true"' : ""}>
      ${S.reels.map((r, i) => `
        <button type="button" class="reel" data-idx="${i}"${dup ? ' tabindex="-1"' : ""} aria-label="Play ${r.title} reel">
          <img src="${r.cover}" alt="${r.title}" loading="lazy" />
          <video autoplay muted loop playsinline preload="metadata" poster="${r.cover}" src="${r.video}"></video>
          <span class="reel__top"><span>@${handle}</span><span>${r.tag}</span></span>
          <span class="reel__bottom"><h3>${r.title}</h3><p>Tap to watch with sound</p></span>
        </button>`).join("")}
    </div>`;

  reelsStage.innerHTML = `<div class="reels__track">${renderReelGroup(false)}${renderReelGroup(true)}</div>`;

  const reelVideos = $$("video", reelsStage);
  if (!reduced && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      reelVideos.forEach((vid) => {
        if (entry.isIntersecting) vid.play().catch(() => {});
        else vid.pause();
      });
    }, { rootMargin: "200px 0px", threshold: 0.01 }).observe(reelsStage);
  } else if (!reduced) {
    reelVideos.forEach((vid) => vid.play().catch(() => {}));
  }

  const modal = $("#reelModal");
  const modalContent = $("#reelModalContent");

  function openReelModal(r) {
    if (!r) return;
    window.hero3d && window.hero3d.pause();
    const mediaHTML = r.video
      ? `<video class="modal__video" src="${r.video}" poster="${r.cover || ""}" controls autoplay playsinline></video>`
      : `<img class="modal__photo" src="${r.cover || ""}" alt="${r.title}" />`;

    modalContent.innerHTML = `
      ${mediaHTML}
      <div class="modal__reel-foot">
        <div>
          <h3>${r.title}</h3>
          <p>${r.tag || "Macha's Coffee & Kitchen"}</p>
        </div>
        <div class="modal__reel-actions">
          ${r.dishName && r.price ? `<button type="button" class="btn btn--primary btn--sm" id="modalOrderBtn">Add ${r.dishName} · ₹${r.price}</button>` : ""}
          <a class="btn btn--outline btn--sm" href="${profileURL}" target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>`;

    const orderBtn = $("#modalOrderBtn", modalContent);
    if (orderBtn) {
      orderBtn.addEventListener("click", () => {
        addToBag(r.dishName, r.price);
        orderBtn.textContent = "Added to Order Bag";
      });
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    lenis && lenis.stop();
  }
  window.openReelModal = openReelModal;

  /* Interactive 2-Part Side-to-Side Pinned Album & Cursor Physics */
  const storyAlbum = $("#storyAlbum");
  const albumTrack = $("#albumTrack");
  const albumRailBar = $("#albumRailBar");
  const albumPrev = $("#albumPrev");
  const albumNext = $("#albumNext");

  if (storyAlbum && albumTrack) {
    const handleAlbumSelect = (el) => {
      if (!el) return;
      openReelModal({
        title: el.dataset.title || "Macha's Coffee & Kitchen",
        tag: el.dataset.reel ? "Instagram Reel" : "Scrapbook Photo",
        video: el.dataset.reel || "",
        cover: el.dataset.img || ""
      });
    };
    storyAlbum.addEventListener("click", (e) => {
      handleAlbumSelect(e.target.closest("[data-album-item]"));
    });
    storyAlbum.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const item = e.target.closest("[data-album-item]");
        if (item) {
          e.preventDefault();
          handleAlbumSelect(item);
        }
      }
    });

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const isDesktopAlbum = () => window.innerWidth > 1080 && !reduced;

    let pos = 0;
    let targetPos = 0;
    let cx = 0, cy = 0, tx = 0, ty = 0;
    let isHovering = false;
    let albumTouching = false;
    let manualUntil = 0;
    let idleTime = 0;
    let lastTick = performance.now();
    let albumVisible = true;
    let lastActivePart = -1;

    function syncAlbumTabs(p) {
      const activePart = p >= 0.5 ? 1 : 0;
      if (activePart === lastActivePart) return;
      lastActivePart = activePart;
      if (albumPrev) albumPrev.disabled = activePart === 0;
      if (albumNext) albumNext.disabled = activePart === 1;
    }
    syncAlbumTabs(0);

    function goToPart(part) {
      const p = part ? 1 : 0;
      manualUntil = performance.now() + 4500;
      idleTime = p === 1 ? Math.PI / 0.45 : 0;
      if (isDesktopAlbum()) {
        targetPos = p;
      } else {
        storyAlbum.scrollTo({ left: p * (storyAlbum.scrollWidth - storyAlbum.clientWidth), behavior: "smooth" });
      }
    }

    if (albumPrev) albumPrev.addEventListener("click", () => goToPart(0));
    if (albumNext) albumNext.addEventListener("click", () => goToPart(1));

    storyAlbum.addEventListener("pointerenter", () => {
      if (!isDesktopAlbum()) return;
      isHovering = true;
      manualUntil = 0;
      storyAlbum.classList.add("is-active");
    });

    storyAlbum.addEventListener("pointermove", (e) => {
      if (!isDesktopAlbum()) return;
      if (!isHovering) {
        isHovering = true;
        storyAlbum.classList.add("is-active");
      }
      const rect = storyAlbum.getBoundingClientRect();
      const mx = clamp((e.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
      const my = clamp((e.clientY - rect.top) / Math.max(rect.height, 1), 0, 1);
      targetPos = clamp((mx - 0.14) / 0.72, 0, 1);
      tx = (mx - 0.5) * 2;
      ty = (my - 0.5) * 2;
    }, { passive: true });

    storyAlbum.addEventListener("pointerleave", () => {
      isHovering = false;
      tx = 0;
      ty = 0;
      storyAlbum.classList.remove("is-active");
      // Sync idle cosine phase smoothly to current pos so resume has zero jump
      const clamped = clamp(1 - 2 * pos, -1, 1);
      idleTime = Math.acos(clamped) / 0.45;
    });

    storyAlbum.addEventListener("touchstart", () => { albumTouching = true; }, { passive: true });
    ["touchend", "touchcancel"].forEach((ev) => storyAlbum.addEventListener(ev, () => {
      albumTouching = false;
      manualUntil = performance.now() + 3500;
      if (!isDesktopAlbum()) {
        const maxScroll = Math.max(1, storyAlbum.scrollWidth - storyAlbum.clientWidth);
        const p = clamp(storyAlbum.scrollLeft / maxScroll, 0, 1);
        idleTime = Math.acos(clamp(1 - 2 * p, -1, 1)) / 0.45;
      }
    }, { passive: true }));

    storyAlbum.addEventListener("scroll", () => {
      if (isDesktopAlbum()) return;
      const maxScroll = Math.max(1, storyAlbum.scrollWidth - storyAlbum.clientWidth);
      const p = clamp(storyAlbum.scrollLeft / maxScroll, 0, 1);
      if (albumRailBar) albumRailBar.style.transform = `translateX(${p * 100}%)`;
      syncAlbumTabs(p);
    }, { passive: true });

    window.addEventListener("resize", () => {
      if (!isDesktopAlbum()) {
        albumTrack.style.transform = "";
        storyAlbum.style.removeProperty("--swing");
        storyAlbum.style.removeProperty("--px");
        storyAlbum.style.removeProperty("--py");
      }
    });

    new IntersectionObserver(([entry]) => {
      albumVisible = entry.isIntersecting;
      if (albumVisible) lastTick = performance.now();
    }, { threshold: 0.05 }).observe(storyAlbum);

    (function albumTick(now) {
      requestAnimationFrame(albumTick);
      const dt = Math.min(0.05, Math.max(0, (now - lastTick) / 1000));
      lastTick = now;
      if (!albumVisible || reduced) return;

      if (isDesktopAlbum()) {
        if (!isHovering && now > manualUntil) {
          idleTime += dt;
          targetPos = 0.5 - 0.5 * Math.cos(idleTime * 0.45);
        }

        const vel = targetPos - pos;
        pos += vel * 0.06;
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;

        const swing = clamp(vel * 24, -6.5, 6.5);
        albumTrack.style.transform = `translate3d(${(-pos * 50).toFixed(3)}%, 0, 0)`;
        storyAlbum.style.setProperty("--swing", `${swing.toFixed(2)}deg`);
        storyAlbum.style.setProperty("--px", `${(cx * 10).toFixed(2)}px`);
        storyAlbum.style.setProperty("--py", `${(cy * 7).toFixed(2)}px`);
        if (albumRailBar) albumRailBar.style.transform = `translateX(${(pos * 100).toFixed(2)}%)`;
        syncAlbumTabs(pos);
      } else if (!albumTouching && now > manualUntil) {
        const maxScroll = Math.max(0, storyAlbum.scrollWidth - storyAlbum.clientWidth);
        if (maxScroll > 4) {
          idleTime += dt;
          const p = 0.5 - 0.5 * Math.cos(idleTime * 0.45);
          storyAlbum.scrollLeft = p * maxScroll;
        }
      }
    })(performance.now());
  }

  reelsStage.addEventListener("click", (e) => {
    const card = e.target.closest(".reel");
    if (!card) return;
    openReelModal(S.reels[Number(card.dataset.idx)]);
  });

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    const vid = $("video", modalContent);
    if (vid) vid.pause();
    setTimeout(() => { modalContent.innerHTML = ""; }, 300);
    window.hero3d && window.hero3d.resume();
    lenis && lenis.start();
  };
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("is-open")) closeModal();
      if (bagModal.classList.contains("is-open")) closeBagModal();
    }
  });

  /* ---------- Render & Transitions: Animated Google Reviews Showcase ---------- */
  const starSVG = `<svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9z"/></svg>`;
  const reviewsSection = $("#reviews");
  const reviewsGrid = $("#reviewsGrid");
  const revDots = $("#revDots");
  const revPrev = $("#revPrev");
  const revNext = $("#revNext");

  if (reviewsGrid && S.reviews.length) {
    const revPerPage = () => (window.innerWidth <= 600 ? 1 : window.innerWidth <= 1080 ? 2 : 3);
    let currentPerPage = revPerPage();
    let revPage = 0;
    let revToken = 0;
    let revTimer = null;
    let revHover = false;
    let revVisible = false;

    const totalPages = () => Math.max(1, Math.ceil(S.reviews.length / currentPerPage));

    function renderReviewsDOM(page) {
      const pages = totalPages();
      revPage = ((page % pages) + pages) % pages;
      const slice = [];
      for (let i = 0; i < currentPerPage; i++) {
        slice.push(S.reviews[(revPage * currentPerPage + i) % S.reviews.length]);
      }

      reviewsGrid.innerHTML = slice.map((r) => `
        <article class="review">
          <div>
            <div class="review__top">
              <div class="stars" aria-label="${r.stars} out of 5 stars">${starSVG.repeat(r.stars)}</div>
              <span class="review__badge">Verified Guest</span>
            </div>
            <p class="review__quote" style="margin-top:14px">
              <span class="review__quote-mark" aria-hidden="true">&ldquo;</span>${r.text}
            </p>
          </div>
          <footer>
            <div class="review__author">
              <span class="review__avatar" aria-hidden="true">${r.name.charAt(0)}</span>
              <div>
                <strong>${r.name}</strong>
                <span>Google Review</span>
              </div>
            </div>
          </footer>
        </article>`).join("");

      if (revDots) {
        revDots.innerHTML = Array.from({ length: pages }, (_, i) => `
          <button type="button" class="rev-dot${i === revPage ? " is-active" : ""}" data-page="${i}" aria-label="Show reviews page ${i + 1}"></button>
        `).join("");
      }
    }

    function goReviewPage(nextPage, dir = 1) {
      const pages = totalPages();
      const targetPage = ((nextPage % pages) + pages) % pages;
      if (targetPage === revPage && reviewsGrid.children.length) return;
      const token = ++revToken;
      const existing = $$(".review", reviewsGrid);

      if (hasGsap && !reduced && existing.length) {
        gsap.killTweensOf(existing);
        gsap.to(existing, {
          x: -dir * 34,
          opacity: 0,
          scale: 0.96,
          duration: 0.22,
          stagger: 0.03,
          ease: "power2.in",
          onComplete: () => {
            if (token !== revToken) return;
            renderReviewsDOM(targetPage);
            const incoming = $$(".review", reviewsGrid);
            gsap.fromTo(
              incoming,
              { x: dir * 44, y: 12, opacity: 0, scale: 0.96 },
              { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.52, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" }
            );
          }
        });
      } else {
        renderReviewsDOM(targetPage);
      }
    }

    function resetReviewAuto() {
      clearInterval(revTimer);
      if (reduced) return;
      revTimer = setInterval(() => {
        if (revVisible && !revHover && !document.hidden) {
          goReviewPage(revPage + 1, 1);
        }
      }, 5500);
    }

    renderReviewsDOM(0);
    resetReviewAuto();

    if (revPrev) revPrev.addEventListener("click", () => { goReviewPage(revPage - 1, -1); resetReviewAuto(); });
    if (revNext) revNext.addEventListener("click", () => { goReviewPage(revPage + 1, 1); resetReviewAuto(); });
    if (revDots) {
      revDots.addEventListener("click", (e) => {
        const dot = e.target.closest(".rev-dot");
        if (!dot) return;
        const p = Number(dot.dataset.page);
        if (p === revPage) return;
        goReviewPage(p, p > revPage ? 1 : -1);
        resetReviewAuto();
      });
    }

    if (reviewsSection) {
      reviewsSection.addEventListener("pointerenter", () => { revHover = true; });
      reviewsSection.addEventListener("pointerleave", () => { revHover = false; });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([entry]) => {
          revVisible = entry.isIntersecting;
        }, { threshold: 0.15 }).observe(reviewsSection);
      } else {
        revVisible = true;
      }
    }

    window.addEventListener("resize", () => {
      const nextPer = revPerPage();
      if (nextPer !== currentPerPage) {
        currentPerPage = nextPer;
        renderReviewsDOM(0);
      }
    });
  }

  /* ---------- Mobile Burger & Active Nav Highlight ---------- */
  const burger = $("#burger");
  const links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("is-open");
    burger.setAttribute("aria-expanded", false);
  }));

  const sections = ["menu", "reels", "dining", "reviews", "visit"].map((id) => document.getElementById(id));
  const activeIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        $$("a", links).forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach((s) => s && activeIO.observe(s));

  /* ---------- Smooth Scroll (Lenis) ---------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", () => { window.ScrollTrigger && ScrollTrigger.update(); });
    if (hasGsap) {
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })();
    }
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(target, { offset: -72 }) : target.scrollIntoView({ behavior: "smooth" });
  }));

  /* ---------- Counters ---------- */
  function runCounter(el) {
    const end = parseFloat(el.dataset.count);
    const dec = +(el.dataset.decimals || 0);
    const suf = el.dataset.suffix || "";
    const obj = { v: 0 };
    if (!hasGsap || reduced) {
      el.textContent = end.toFixed(dec) + suf;
      return;
    }
    gsap.to(obj, {
      v: end,
      duration: 1.4,
      ease: "power2.out",
      onUpdate: () => (el.textContent = obj.v.toFixed(dec) + suf)
    });
  }
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        runCounter(en.target);
        counterIO.unobserve(en.target);
      }
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => counterIO.observe(el));

  /* ---------- Reservation -> WhatsApp ---------- */
  const form = $("#reserveForm");
  const msg = $("#formMsg");
  form.elements.date.min = new Date().toISOString().split("T")[0];
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    ["name", "phone", "date", "time"].forEach((n) => {
      const el = form.elements[n];
      const bad = !el.value.trim();
      el.classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) {
      msg.style.color = "var(--terracotta)";
      msg.textContent = "Please fill in your name, phone, date, and time.";
      return;
    }
    const f = form.elements;
    const text = `Hi Macha's! I'd like to reserve a table.\n\nName: ${f.name.value}\nPhone: ${f.phone.value}\nDate: ${f.date.value}\nTime: ${f.time.value}\nGuests: ${f.guests.value}\nSeating: ${f.seat.value}${f.note.value ? `\nOccasion: ${f.note.value}` : ""}`;
    msg.style.color = "";
    msg.textContent = "Opening WhatsApp...";
    window.open(waLink(text), "_blank", "noopener");
  });

  /* ---------- Restrained Spatial Scroll Animations ---------- */
  function setupScrollAnimations() {
    window.hero3d && window.hero3d.intro();
    if (!hasGsap || !window.ScrollTrigger || reduced) return;

    // Hero entrance
    gsap.from(".hero__title .word", { yPercent: 105, duration: 0.85, stagger: 0.08, ease: "power3.out" });
    gsap.from(".reveal-hero", { y: 18, opacity: 0, duration: 0.7, stagger: 0.07, ease: "power2.out", delay: 0.12 });

    // Chapter 2: Tactile pin-swing reveal on #storyAlbum
    gsap.from("#storyAlbum .pin-card", {
      y: 28,
      opacity: 0,
      rotate: (i) => (i % 2 === 0 ? -4 : 4),
      stagger: 0.06,
      duration: 0.85,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger: "#storyAlbum", start: "top 85%" }
    });

    // Chapter 3: Scroll-triggered entrance for Menu cards
    ScrollTrigger.create({
      trigger: "#menuGrid",
      start: "top 84%",
      once: true,
      onEnter: () => animateMenuCardsIn(1)
    });

    // Chapter 6: Staggered wave reveal for Services cards
    gsap.from("#amenities .service-cell", {
      y: 28,
      opacity: 0,
      scale: 0.96,
      stagger: 0.07,
      duration: 0.65,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: "#amenities .services-grid", start: "top 85%" }
    });

    // Subtle editorial reveals
    $$(".section .kicker, .section .h2, .section .lead, .stats, .reserve__card, .insta-boost, .visit__list > div")
      .filter((el) => !el.closest(".reserve__card") || el.classList.contains("reserve__card"))
      .forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" }
        });
      });

    ScrollTrigger.refresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupScrollAnimations);
  } else {
    setupScrollAnimations();
  }
})();
