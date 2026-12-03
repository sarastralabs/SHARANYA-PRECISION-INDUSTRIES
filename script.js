(() => {
  const WA_NUMBER = "919164724117";
  const EMAIL = "maheshkerbmk@gmail.com";

  /* ---------- Gear SVG generator ---------- */
  function gearPath(teeth, rOuter, rRoot, cx = 100, cy = 100) {
    const step = (Math.PI * 2) / teeth;
    const pts = [];
    for (let i = 0; i < teeth; i++) {
      const a = i * step;
      // root -> flank -> tip -> tip -> flank -> root
      const p = [
        [rRoot, a],
        [rOuter, a + step * 0.18],
        [rOuter, a + step * 0.45],
        [rRoot, a + step * 0.63],
      ];
      p.forEach(([r, ang]) => pts.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]));
    }
    return "M" + pts.map(p => p.map(n => n.toFixed(2)).join(" ")).join(" L") + " Z";
  }

  // Outline gears used decoratively (hero, tile, certificate ring)
  document.querySelectorAll("[data-gear]").forEach(el => {
    const teeth = +el.dataset.gear || 24;
    el.innerHTML =
      `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="2">
        <path d="${gearPath(teeth, 98, 88)}"/>
        <circle cx="100" cy="100" r="70"/>
        <circle cx="100" cy="100" r="28"/>
        <rect x="94" y="66" width="12" height="10"/>
      </svg>`;
  });

  // Gear blank card art: a turned blank with hub and bore (no teeth yet)
  document.querySelectorAll(".art-gearblank").forEach(g => {
    g.innerHTML = `
      <ellipse cx="100" cy="122" rx="70" ry="26" class="art-fill"/>
      <rect x="30" y="92" width="140" height="30" class="art-fill" style="stroke:none"/>
      <path d="M30 92 V122 M170 92 V122" class="art-line"/>
      <ellipse cx="100" cy="92" rx="70" ry="26" class="art-fill"/>
      <ellipse cx="100" cy="88" rx="32" ry="12" class="art-line"/>
      <ellipse cx="100" cy="88" rx="14" ry="5.5" class="art-hole"/>
      <path d="${gearPath(36, 70, 66, 100, 92).replace(/([\d.]+) ([\d.]+)/g, (m, x, y) => `${x} ${(92 + (y - 92) * 0.37).toFixed(2)}`)}" class="art-thread" fill="none"/>`;
  });

  /* ---------- Hero blueprint: gear blank technical drawing ---------- */
  const bp = document.getElementById("blueprint");
  if (bp) {
    const C = { x: 200, y: 200 };           // main gear centre
    const S = { x: 330, y: 70 };            // small meshing gear centre
    const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bp-dim" marker-start="url(#bpArrow)" marker-end="url(#bpArrow)"/>`;
    // half-section of the gear blank (side view), centred on x = 200
    const secTop = 392, secBot = 446, hubTop = 382, hubBot = 456;
    bp.innerHTML = `
<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <pattern id="bpGridS" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" class="bp-grid-s"/></pattern>
    <pattern id="bpGrid" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="url(#bpGridS)"/><path d="M50 0H0V50" class="bp-grid-l"/></pattern>
    <pattern id="bpHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="bp-hatch"/></pattern>
    <marker id="bpArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 2L8 5L0 8Z" class="bp-arrowhead"/></marker>
    <radialGradient id="bpGlow" cx="50%" cy="38%" r="55%"><stop offset="0" stop-color="#1f9ad6" stop-opacity=".16"/><stop offset="1" stop-color="#1f9ad6" stop-opacity="0"/></radialGradient>
    <radialGradient id="bpFadeG" cx="50%" cy="45%" r="55%"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="bpFade"><rect width="400" height="520" fill="url(#bpFadeG)"/></mask>
  </defs>
  <rect width="400" height="520" fill="url(#bpGlow)"/>
  <rect width="400" height="520" fill="url(#bpGrid)" mask="url(#bpFade)"/>

  <!-- centre lines -->
  <line x1="40" y1="${C.y}" x2="360" y2="${C.y}" class="bp-center"/>
  <line x1="${C.x}" y1="40" x2="${C.x}" y2="${hubBot + 14}" class="bp-center"/>

  <!-- main gear (front view), rotating -->
  <g class="bp-part">
    <g>
      <animateTransform attributeName="transform" type="rotate" from="0 ${C.x} ${C.y}" to="360 ${C.x} ${C.y}" dur="48s" repeatCount="indefinite"/>
      <path d="${gearPath(32, 128, 116, C.x, C.y)}" class="bp-gear"/>
      <circle cx="${C.x}" cy="${C.y}" r="92" class="bp-line"/>
      <circle cx="${C.x}" cy="${C.y}" r="48" class="bp-line"/>
      ${[0, 60, 120, 180, 240, 300].map(a => {
        const r = 70, rad = a * Math.PI / 180;
        return `<circle cx="${(C.x + r * Math.cos(rad)).toFixed(1)}" cy="${(C.y + r * Math.sin(rad)).toFixed(1)}" r="9" class="bp-line"/>`;
      }).join("")}
      <path d="M${C.x - 24} ${C.y} A24 24 0 1 1 ${C.x + 24} ${C.y} A24 24 0 0 1 ${C.x - 24} ${C.y}Z M${C.x - 6} ${C.y - 30} h12 v8 h-12z" class="bp-bore"/>
    </g>
    <circle cx="${C.x}" cy="${C.y}" r="122" class="bp-pitch"/>
  </g>

  <!-- small meshing gear -->
  <g class="bp-part bp-part--small">
    <animateTransform attributeName="transform" type="rotate" from="0 ${S.x} ${S.y}" to="-360 ${S.x} ${S.y}" dur="${(48 * 14 / 32).toFixed(2)}s" repeatCount="indefinite"/>
    <path d="${gearPath(14, 58, 46, S.x, S.y)}" class="bp-gear bp-gear--accent"/>
    <circle cx="${S.x}" cy="${S.y}" r="16" class="bp-line"/>
  </g>

  <!-- leader + labels on the front view -->
  <line x1="${C.x + 94}" y1="${C.y + 90}" x2="${C.x + 140}" y2="${C.y + 128}" class="bp-leader"/>
  <text x="${C.x + 142}" y="${C.y + 140}" class="bp-label" text-anchor="end">GEAR BLANK</text>
  <text x="44" y="56" class="bp-label bp-label--dim">FRONT VIEW</text>

  <!-- section A-A (side view) -->
  <text x="44" y="${secTop - 22}" class="bp-label bp-label--dim">SECTION A–A</text>
  <g class="bp-section">
    <rect x="72" y="${secTop}" width="256" height="${secBot - secTop}" class="bp-solid"/>
    <rect x="148" y="${hubTop}" width="104" height="${hubBot - hubTop}" class="bp-solid"/>
    <rect x="176" y="${hubTop}" width="48" height="${hubBot - hubTop}" class="bp-void"/>
    <path d="M72 ${secTop}h76v-10h28v${hubBot - hubTop}h-28v-10h-76z" class="bp-outline"/>
    <path d="M328 ${secTop}h-76v-10h-28v${hubBot - hubTop}h28v-10h76z" class="bp-outline"/>
  </g>
  ${arrow(72, hubBot + 26, 328, hubBot + 26)}
  <line x1="72" y1="${secBot + 4}" x2="72" y2="${hubBot + 32}" class="bp-ext"/>
  <line x1="328" y1="${secBot + 4}" x2="328" y2="${hubBot + 32}" class="bp-ext"/>
  <text x="200" y="${hubBot + 20}" class="bp-label" text-anchor="middle">Ø OD</text>
  ${arrow(352, secTop, 352, secBot)}
  <line x1="332" y1="${secTop}" x2="358" y2="${secTop}" class="bp-ext"/>
  <line x1="332" y1="${secBot}" x2="358" y2="${secBot}" class="bp-ext"/>
  <text x="364" y="${(secTop + secBot) / 2 + 4}" class="bp-label">F</text>

  <!-- scanning line -->
  <line x1="0" y1="0" x2="400" y2="0" class="bp-scan"><animate attributeName="y1" values="30;490;30" dur="9s" repeatCount="indefinite"/><animate attributeName="y2" values="30;490;30" dur="9s" repeatCount="indefinite"/></line>

</svg>`;
    // Mark strokes to be "drawn" on load (pathLength=1 lets one dash cover any shape)
    const drawSel = ".bp-gear, .bp-line, .bp-bore, .bp-outline, .bp-leader, .bp-ext, .bp-dim";
    bp.querySelectorAll(drawSel).forEach((el, i) => {
      el.setAttribute("pathLength", "1");
      el.classList.add("bp-draw");
      el.style.setProperty("--d", `${0.35 + Math.min(i, 24) * 0.05}s`);
    });
  }

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const ANIM = document.documentElement.classList.contains("anim");

  /* ---------- Split headings into words (for the rising-word effect) ---------- */
  function splitWords(el) {
    let n = 0;
    [...el.childNodes].forEach(node => {
      if (node.nodeType !== 3) return;           // keep <br> and other elements
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
        const w = document.createElement("span");
        w.className = "w";
        w.innerHTML = `<span style="--wd:${n++ * 70}ms">${part.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`;
        frag.appendChild(w);
      });
      node.replaceWith(frag);
    });
    el.classList.add("split");
  }
  if (ANIM) document.querySelectorAll(".hero__title, .h2").forEach(splitWords);

  /* ---------- Scroll reveal (with stagger) ---------- */
  const revealEls = document.querySelectorAll([
    ".section__head", ".about__grid > *", ".since", ".quality__grid > div:last-child", ".faq__grid > div:first-child",
    ".quote", ".office", ".cert-doc",
    // staggered groups
    ".card", ".feature", ".industry", ".stat", ".machine-list li", ".g-item", ".cert-facts > div",
    ".faq__list details", ".footer__grid > div", ".hero__tiles .tile",
  ].join(","));
  revealEls.forEach(el => {
    el.classList.add("reveal");
    const sibs = [...el.parentElement.children].filter(s => s.tagName === el.tagName);
    const i = sibs.indexOf(el);
    if (sibs.length > 1) el.style.setProperty("--rd", `${(i % 8) * 90}ms`);
  });
  const wipeEls = document.querySelectorAll(".about__photo, .machines__photo, .card__art");
  wipeEls.forEach(el => el.classList.add("wipe"));

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  revealEls.forEach(el => io.observe(el));

  // A fully clipped element never reports as visible, so watch each wipe's parent instead
  const wio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      [...e.target.children].filter(c => c.classList.contains("wipe")).forEach(c => c.classList.add("is-in"));
      wio.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  new Set([...wipeEls].map(el => el.parentElement)).forEach(p => wio.observe(p));

  /* ---------- Page load: hero entrance ---------- */
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-loaded")));

  /* ---------- Nav state, scroll progress, scrollspy ---------- */
  const nav = document.querySelector(".nav");
  const bar = document.createElement("div");
  bar.className = "progress";
  document.body.appendChild(bar);
  let ticking = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("is-scrolled", scrollY > 8);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const navLinks = [...document.querySelectorAll(".nav__links a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });

  /* ---------- Hero blueprint parallax (mouse) ---------- */
  const heroEl = document.querySelector(".hero");
  if (ANIM && bp && matchMedia("(pointer: fine)").matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      bp.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.05 ? requestAnimationFrame(loop) : 0;
    };
    heroEl.addEventListener("mousemove", e => {
      const r = heroEl.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -18;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -14;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    heroEl.addEventListener("mouseleave", () => { tx = ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
  }

  /* ---------- Count-up stats ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, t0 = performance.now(), dur = 1400;
      const tick = now => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => cio.observe(c));

  /* ---------- Quote form → WhatsApp / email ---------- */
  const form = document.getElementById("quoteForm");
  const errorEl = document.getElementById("formError");
  let via = "whatsapp";
  form.querySelectorAll("button[type=submit]").forEach(b => b.addEventListener("click", () => { via = b.dataset.via; }));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const missing = ["name", "phone"].filter(k => !String(d[k] || "").trim());
    form.querySelectorAll("input").forEach(i => i.classList.toggle("invalid", missing.includes(i.name)));
    if (missing.length) { errorEl.textContent = "Please enter your name and phone number."; return; }
    errorEl.textContent = "";

    const lines = [
      "Quote request: Sharanya Precision Industries",
      `Name: ${d.name}`,
      d.company && `Company: ${d.company}`,
      `Phone: ${d.phone}`,
      `Product: ${d.product}`,
      d.qty && `Quantity: ${d.qty}`,
      d.message && `Details: ${d.message}`,
    ].filter(Boolean);
    const text = lines.join("\n");

    if (via === "email") {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Quote request - " + d.product)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  });

  /* ---------- Gallery filters ---------- */
  const filterBtns = document.querySelectorAll(".filter");
  const items = document.querySelectorAll(".g-item");
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    filterBtns.forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
    const f = btn.dataset.filter;
    let k = 0;
    items.forEach(it => {
      const hide = f !== "all" && it.dataset.cat !== f;
      it.classList.toggle("is-hidden", hide);
      it.classList.remove("g-pop");
      if (!hide) {
        void it.offsetWidth;                       // restart the pop-in animation
        it.style.setProperty("--pd", `${k++ * 60}ms`);
        it.classList.add("g-pop");
      }
    });
  }));

  /* ---------- Lightbox ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  let lbList = [], lbIndex = 0;
  const show = i => {
    lbIndex = (i + lbList.length) % lbList.length;
    const a = lbList[lbIndex];
    lbImg.src = a.getAttribute("href");
    lbImg.alt = a.querySelector("img")?.alt || "";
    const multi = lbList.length > 1;
    lb.querySelectorAll(".lightbox__nav").forEach(b => b.hidden = !multi);
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll("[data-lightbox]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    lbList = a.classList.contains("g-item")
      ? [...document.querySelectorAll(".g-item:not(.is-hidden)")]
      : [a];
    show(lbList.indexOf(a));
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb.querySelector(".lightbox__close").focus();
  }));
  lb.querySelector(".lightbox__close").addEventListener("click", close);
  lb.querySelector(".lightbox__prev").addEventListener("click", () => show(lbIndex - 1));
  lb.querySelector(".lightbox__next").addEventListener("click", () => show(lbIndex + 1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(lbIndex - 1);
    if (e.key === "ArrowRight") show(lbIndex + 1);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
