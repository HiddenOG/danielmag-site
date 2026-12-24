// Daniel Mag Obontuaren Ltd — interactions and motion.
// Set EMAIL once here. Services are listed in SERVICES below, products in js/products.js.
{
  const EMAIL = "danielmag@gmail.com";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8h12M10 4l4 4-4 4"/></svg>';

  /* ---------- Services: [title, text, photo, link, icon]. Products are in js/products.js ---------- */
  const SERVICES = [
    ["Sourcing &amp; Procurement", "We find the right manufacturer or stockist, compare offers and manage the order for you.", "product-8", "service-sourcing.html", "M11 4a7 7 0 110 14 7 7 0 010-14zM16 16l5 5"],
    ["Piping Materials Supply", "Pipes, fittings, flanges, valves and bolting, supplied as single items or full packages.", "product-1", "service-piping-materials.html", "M4 9h10a4 4 0 014 4v7M4 13h10M14 9v4"],
    ["Equipment Supply", "Radiators, generators, pumps and heavy-duty equipment for plants, projects and shutdowns.", "product-7", "service-equipment.html", "M3 17h18M5 17V9h7l3 4h4v4M7 20a2 2 0 100-4 2 2 0 000 4zm10 0a2 2 0 100-4 2 2 0 000 4z"],
    ["Inspection &amp; Documentation", "Materials checked against your specification, with certificates and test reports in order.", "why-2", "service-inspection.html", "M6 2h9l5 5v15H6zM9 13l2 2 4-4"],
    ["Contracting &amp; Manpower", "Supply contracts, skilled people and project support, arranged through one contact.", "why-3", "service-manpower.html", "M4 7h16v12H4zM9 7V4h6v3M4 12h16"],
    ["Pipeline Installation", "Laying, welding and tie-in of pipelines, with the pipe, fittings and valves supplied by us.", "service-pipeline", "service-pipeline.html", "M2 9h20M2 15h20M7 6v12M17 6v12"],
    ["Steel Fabrication", "Structural steelwork, pipe spools and supports, cut and welded to your drawings.", "service-fabrication", "service-fabrication.html", "M4 5h16M4 19h16M12 5v14M8 5v3M16 5v3M8 19v-3M16 19v-3"],
    ["Plant Installation", "Equipment, piping and electrical items installed and connected on your site.", "why-1", "service-plant.html", "M3 21V11l6 4v-4l6 4V4h5v17zM8 18h2M14 18h2"],
    ["Shipping &amp; Warehousing", "Freight, haulage and storage arranged, so materials are ready when your project needs them.", "service-shipping", "service-shipping.html", "M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"]
  ];
  const rail = $("#rail");
  if (rail) rail.innerHTML = SERVICES.map(([t, d, img, href, ic]) => `
    <a class="pc" href="${href}">
      <div class="bg"><img class="ph" loading="lazy" decoding="async" src="img/${img}.webp" srcset="img/${img}-m.webp 1080w, img/${img}.webp 1540w" sizes="(max-width:767px) 360px, 800px" alt="" onerror="this.remove()"></div>
      <div><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${ic}"/></svg></span><h3>${t}</h3></div>
      <div class="ft"><span class="tx">${d}</span><span class="lbl">View Service</span><span class="go">${arrow}</span></div>
    </a>`).join("");

  /* ---------- Services page cards: one open at a time, the last one hovered stays open ---------- */
  const sgrid = $("#sgrid");
  if (sgrid) {
    sgrid.innerHTML = SERVICES.map(([t, d, img, href, ic], i) => `
    <a class="sc${i === 1 ? " on" : ""}" href="${href}">
      <div class="bg"><img class="ph" loading="lazy" decoding="async" src="img/${img}.webp" srcset="img/${img}-m.webp 1080w, img/${img}.webp 1540w" sizes="(max-width:767px) 360px, 800px" alt=""><div class="strips">${[0, 1, 2, 3].map(n => `<i style="--i:${n}"></i>`).join("")}</div></div>
      <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${ic}"/></svg></span>
      <h3>${t}</h3><p class="tx">${d}</p>
      <div class="ft"><span class="lbl">View Service</span><span class="go">${arrow}</span></div>
    </a>`).join("");
    const cards = $$(".sc"), open = c => cards.forEach(x => x.classList.toggle("on", x === c));
    cards.forEach(c => { c.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") open(c); }); c.addEventListener("focus", () => open(c)); });
    // No hover on touch screens: open whichever card is nearest the middle of the screen
    if (matchMedia("(hover:none)").matches) addEventListener("scroll", () => {
      const mid = innerHeight / 2, gap = c => { const r = c.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - mid); };
      open(cards.reduce((a, b) => gap(b) < gap(a) ? b : a));
    }, { passive: true });
  }

  /* ---------- Services page benefits: timed tabs, photo changes in four strips ---------- */
  const ben = $("#ben");
  if (ben) {
    const bar = ben.querySelector(".ben-t"), tabs = [...bar.children], base = ben.querySelector("img.ph");
    // Fetch the other tab photos only when the section is getting close
    const pre = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { pre.disconnect(); tabs.slice(1).forEach(t => { new Image().src = t.dataset.ph; }); } }, { rootMargin: "1200px" });
    pre.observe(ben);
    let at = 0, clear = 0;
    const show = n => {
      if (n === at) return;
      at = n;
      tabs.forEach((t, i) => { t.classList.toggle("on", i === n); t.setAttribute("aria-pressed", i === n); });
      const src = tabs[n].dataset.ph;
      if (reduce) { base.src = src; return; }
      const strips = [0, 1, 2, 3].map(i => {
        const s = document.createElement("div");
        s.className = "strip"; s.style.cssText = `left:${i * 25}%;--i:${i}`;
        s.innerHTML = `<span><img src="${src}" alt="" style="left:${-i * 99.6}%"></span>`;
        ben.insertBefore(s, bar); return s;
      });
      void ben.offsetWidth; strips.forEach(s => s.classList.add("up"));
      clearTimeout(clear);
      clear = setTimeout(() => { base.src = src; base.decode().catch(() => {}).then(() => ben.querySelectorAll(".strip").forEach(s => { if (s.querySelector("img").getAttribute("src") === tabs[at].dataset.ph) s.remove(); })); }, 1300);
    };
    tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
    if (!reduce) {
      bar.classList.add("run", "hold");
      bar.addEventListener("animationend", e => { if (e.animationName === "bar") show((at + 1) % tabs.length); });
      new IntersectionObserver(es => bar.classList.toggle("hold", !es[es.length - 1].isIntersecting), { threshold: .3 }).observe(ben);
    }
  }

  // Phones fire "resize" whenever the address bar hides. Re-measuring pinned sections then would make them jump,
  // so touch screens only re-measure when the width changes.
  const onWidth = fn => { let w = innerWidth; addEventListener("resize", () => { if (innerWidth !== w || matchMedia("(hover:hover)").matches) { w = innerWidth; fn(); } }); };

  /* ---------- Mobile menu ---------- */
  const burger = $("#burger"), menu = $("#menu");
  // The quote button moves into the menu on small screens (css/mobile.css)
  const quote = $(".nav .quote")?.cloneNode(true);
  if (quote) { quote.classList.remove("quote"); const li = document.createElement("li"); li.className = "mq"; li.append(quote); menu.append(li); }
  const setMenu = o => { menu.classList.toggle("open", o); document.body.classList.toggle("menu-open", o); burger.setAttribute("aria-expanded", o); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); } });
  matchMedia("(min-width:1241px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

  /* ---------- Heading line reveal: split headings into lines ---------- */
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const splitLines = el => {
    const text = el.dataset.text || el.textContent.trim();
    // Measured on a hidden copy, so a heading that is already playing is left alone unless its line breaks change
    const copy = el.cloneNode(false);
    copy.removeAttribute("id");
    copy.style.cssText = `position:absolute;visibility:hidden;margin:0;width:${el.offsetWidth}px;max-width:none;padding-right:.08em`; // same allowance as .ln, so a full line does not wrap again
    if (el.style.display) copy.style.display = el.style.display;
    copy.innerHTML = text.split(/\s+/).map(w => `<span class="wd">${esc(w)}</span>`).join(" ");
    el.after(copy);
    const lines = [];
    let top = null;
    copy.querySelectorAll(".wd").forEach(w => {
      if (w.offsetTop !== top) { lines.push([]); top = w.offsetTop; }
      lines[lines.length - 1].push(w.textContent);
    });
    copy.remove();
    const key = lines.map(l => l.join(" ")).join("\n");
    if (el.dataset.lines === key) return;
    el.dataset.text = text; el.dataset.lines = key;
    el.setAttribute("aria-label", text);
    el.innerHTML = lines.map((l, i) => `<span class="ln" style="--i:${i}" aria-hidden="true"><span>${esc(l.join(" "))}</span></span>`).join("");
  };
  const targets = () => $$(".rv").flatMap(h => h.id === "hero-h" ? [...h.querySelectorAll(".tx")] : [h]);
  const splitAll = () => targets().forEach(t => {
    if (t.classList.contains("tx") && !t.classList.contains("on")) { t.style.display = "block"; splitLines(t); t.style.display = ""; }
    else splitLines(t);
  });
  splitAll();
  // Lines depend on the web font, so split again once it has loaded
  document.fonts?.ready.then(splitAll);
  document.fonts?.addEventListener?.("loadingdone", splitAll);
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(splitAll, 200); });

  /* ---------- Reveal on enter ---------- */
  $$("[data-img]").forEach(e => e.insertAdjacentHTML("beforeend", `<span class="cols" aria-hidden="true">${[0, 1, 2, 3].map(i => `<i style="--i:${i}"></i>`).join("")}</span>`));
  const rev = $$(".rv,.sub,.ticks,[data-up],[data-img]");
  if (reduce || !("IntersectionObserver" in window)) rev.forEach(e => e.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px" });
    // The top section plays as soon as the page opens; everything else plays when it is scrolled into view.
    const first = $("main section, main .ahero"), top = rev.filter(e => first?.contains(e));
    requestAnimationFrame(() => requestAnimationFrame(() => top.forEach(e => e.classList.add("in"))));
    rev.filter(e => !top.includes(e)).forEach(e => io.observe(e));
  }

  /* ---------- Count-up numbers: <span data-count="15">15</span> ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    const countUp = el => {
      const end = +el.dataset.count, ms = 1800;
      let t0;
      const step = t => {
        t0 ??= t;
        const p = clamp((t - t0) / ms);
        el.textContent = Math.round(end * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    // Waits for the image reveal to clear the number before counting
    const cio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { cio.unobserve(e.target); setTimeout(countUp, 500, e.target); }
    }), { threshold: .4 });
    $$("[data-count]").forEach(el => { el.textContent = "0"; cio.observe(el); });
  }

  /* ---------- Welding photo: endless sparks, arc flicker and smoke ---------- */
  const weld = $("#weld");
  if (weld) {
    const cv = weld.querySelector("canvas"), g = cv.getContext("2d"), arc = weld.querySelector(".arc"), pp = weld.querySelector(".pp");
    const AX = .81, AY = .82;              // where the arc sits in the photo
    let W = 0, H = 0, u = 1, sparks = [], smoke = [], burst = 0, glow = .5, last = 0, raf = 0, seen = false, playing = !reduce;
    const rnd = (a, b) => a + Math.random() * (b - a);
    const fit = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      W = weld.clientWidth; H = weld.clientHeight; u = W / 355;
      cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    };
    const spawn = () => {
      const a = rnd(-Math.PI * 1.02, -Math.PI * .08), v = rnd(60, 330) * u;
      sparks.push({ x: AX * W + rnd(-6, 6) * u, y: AY * H + rnd(-4, 4) * u, vx: Math.cos(a) * v - 25 * u, vy: Math.sin(a) * v, age: 0, life: rnd(.35, 1.3), r: rnd(.5, 1.5) * u });
    };
    const draw = t => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(.04, (t - last) / 1000 || .016); last = t;
      // the arc sputters: mostly on, with brief dips and surges
      if (Math.random() < .22) glow = Math.random() < .12 ? .08 : rnd(.35, 1);
      arc.style.opacity = glow;
      if (burst <= 0 && Math.random() < dt * 1.6) burst = rnd(.1, .35);
      burst -= dt;
      let n = dt * (burst > 0 ? 330 : 95) * (glow > .2 ? 1 : .2);
      n = Math.floor(n) + (Math.random() < n % 1);
      while (n-- > 0) spawn();
      if (smoke.length < 14 && Math.random() < dt * 4) smoke.push({ x: AX * W + rnd(-12, 12) * u, y: (AY - .08) * H, vx: rnd(-9, 5) * u, vy: rnd(-34, -18) * u, r: rnd(12, 22) * u, age: 0, life: rnd(3, 5) });
      g.clearRect(0, 0, W, H);
      g.globalCompositeOperation = "screen";
      smoke = smoke.filter(s => (s.age += dt) < s.life);
      smoke.forEach(s => {
        s.x += s.vx * dt; s.y += s.vy * dt; s.r += 11 * u * dt;
        const k = s.age / s.life, o = Math.sin(k * Math.PI) * .13, f = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        f.addColorStop(0, `rgba(165,205,220,${o})`); f.addColorStop(1, "rgba(165,205,220,0)");
        g.fillStyle = f; g.fillRect(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
      });
      g.globalCompositeOperation = "lighter"; g.lineCap = "round";
      sparks = sparks.filter(s => (s.age += dt) < s.life && s.y < H + 10);
      sparks.forEach(s => {
        s.vy += 420 * u * dt; s.vx *= 1 - .7 * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
        // white-hot, then yellow, then orange as it cools
        const k = s.age / s.life, o = 1 - k * k, c = `255,${Math.round(250 - 130 * k)},${Math.round(225 - 190 * k)}`, x = s.x - s.vx * .028, y = s.y - s.vy * .028;
        g.strokeStyle = `rgba(${c},${o * .22})`; g.lineWidth = s.r * 4;
        g.beginPath(); g.moveTo(x, y); g.lineTo(s.x, s.y); g.stroke();
        g.strokeStyle = `rgba(${c},${o})`; g.lineWidth = s.r;
        g.beginPath(); g.moveTo(x, y); g.lineTo(s.x, s.y); g.stroke();
      });
    };
    // Runs only while on screen and not paused
    const sync = () => {
      weld.classList.toggle("off", !playing);
      pp.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
      cancelAnimationFrame(raf); raf = 0;
      if (playing && seen) { last = performance.now(); raf = requestAnimationFrame(draw); }
    };
    pp.addEventListener("click", () => { playing = !playing; sync(); });
    new ResizeObserver(fit).observe(weld);
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; sync(); }).observe(weld);
    fit(); sync();
  }

  /* ---------- Hero slider ---------- */
  const slides = $$(".slide"), heads = $$("#hero-h .tx"), heroH = $("#hero-h");
  const SLIDE = 5000; // time per slide, in milliseconds
  let cur = 0, timer;
  const go = n => {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("on", i === cur));
    heads.forEach((h, i) => h.classList.toggle("on", i === cur));
    $("#hero-copy").textContent = slides[cur].dataset.copy;
    $("#h-n").textContent = String(cur + 1).padStart(2, "0");
    if (!reduce) { heroH.classList.remove("in"); void heroH.offsetWidth; heroH.classList.add("in"); }
    clearInterval(timer); if (!reduce) timer = setInterval(() => go(cur + 1), SLIDE);
  };
  $("#h-prev")?.addEventListener("click", () => go(cur - 1));
  $("#h-next")?.addEventListener("click", () => go(cur + 1));
  if (!reduce && slides.length) {
    timer = setInterval(() => go(cur + 1), SLIDE);
    // Start the slow zoom on the first photo straight away, like the slides after it
    const bg = slides[0].querySelector(".bg");
    bg.style.cssText = "transition:none;transform:scale(1.12)"; void bg.offsetWidth; bg.style.cssText = "";
  }

  /* ---------- Client logos: moving row ---------- */
  const logos = $("#logos");
  if (logos && !reduce) {
    const set = logos.innerHTML, copy = set.replace(/<li>/g, '<li aria-hidden="true">').replace(/alt="[^"]*"/g, 'alt=""').replace(/loading="lazy"/g, "");
    // Two equal halves of two sets each, so one half always covers a wide screen
    logos.innerHTML = `<div class="logo-track" role="presentation">${set.replace(/loading="lazy"/g, "")}${copy.repeat(3)}</div>`;
    logos.classList.add("run");
  }

  /* ---------- About page: counter rows, sideways industry cards, logos that change places ---------- */
  const rowsC = $$(".cnt-r");
  rowsC.forEach(r => r.addEventListener("pointerenter", () => rowsC.forEach(x => x.classList.toggle("on", x === r))));

  const secPin = $(".sec-pin");
  if (secPin) {
    const box = secPin.parentElement, list = $(".sec-list");
    let far = 0, stick = 0;
    const move = () => {
      const p = clamp((stick - box.getBoundingClientRect().top) / (far * .83 || 1));
      list.style.transform = `translateX(${-p * far}px)`;
    };
    const size = () => {
      far = Math.max(0, list.offsetWidth - document.documentElement.clientWidth);
      // Pins once the cards are fully in view, with a little space under them
      stick = Math.min(0, innerHeight - 72 - secPin.offsetHeight);
      secPin.style.top = stick + "px";
      box.style.height = secPin.offsetHeight + far * .83 + "px";
      move();
    };
    addEventListener("scroll", () => requestAnimationFrame(move), { passive: true });
    new ResizeObserver(size).observe(secPin);
    onWidth(size);
    size();
  }

  const swap = $("#swap");
  if (swap && !reduce) {
    swap.querySelectorAll("img").forEach(i => { i.loading = "eager"; });
    swap.classList.add("run");
    let shown = false;
    new IntersectionObserver(es => { shown = es[es.length - 1].isIntersecting; }).observe(swap);
    const stagger = () => [...swap.children].forEach(l => l.style.setProperty("--w", (Math.random() * .6).toFixed(2) + "s"));
    setInterval(() => {
      if (!shown) return;
      stagger(); swap.classList.add("off");
      setTimeout(() => {
        // The three waiting logos always come in next, mixed with three of the others
        const all = [...swap.children], mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
        const old = mix(all.slice(0, 6));
        swap.append(...mix([...all.slice(6), ...old.slice(0, 3)]), ...old.slice(3));
        stagger(); void swap.offsetWidth; swap.classList.remove("off");
      }, 1400);
    }, 6000);
  }

  /* ---------- Process panels ---------- */
  const panels = $$(".panel");
  panels.forEach(p => {
    const open = () => panels.forEach(q => { q.classList.toggle("on", q === p); q.setAttribute("aria-expanded", q === p); });
    p.addEventListener("click", () => {
      open();
      // Stacked on small screens: the step above folds up, which can push this one off the top
      if (matchMedia("(max-width:991px)").matches) setTimeout(() => { if (p.getBoundingClientRect().top < 0) p.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }, 750);
    });
    p.addEventListener("mouseenter", () => { if (matchMedia("(hover:hover) and (min-width:992px)").matches) open(); });
  });

  /* ---------- Commitments slider ---------- */
  const pt = $("#ptrack");
  $$("[data-p]").forEach(b => b.addEventListener("click", () => pt.scrollBy({ left: +b.dataset.p * (pt.firstElementChild.offsetWidth + 20), behavior: reduce ? "auto" : "smooth" })));

  /* ---------- Scroll-linked: services rail, stats, stacked cards, footer mark ---------- */
  const prod = $(".prod"), pin = $(".prod-pin"), inds = $$(".ind"), stats = $$(".stat"), shots = $$(".imp-ph"), mark = $("#mark");
  const desk = () => matchMedia("(min-width:992px)").matches, wide = () => matchMedia("(min-width:768px)").matches; // wide: tablets too
  // A section taller than the screen pins by its bottom edge, a shorter one by its top
  const pinTop = el => Math.min(0, innerHeight - el.offsetHeight);
  const travel = () => Math.max(0, rail.offsetWidth - document.documentElement.clientWidth);
  let top0 = 0;
  const sizeProd = () => {
    if (!prod) return;
    top0 = pinTop(pin);
    pin.style.top = top0 + "px";
    prod.style.height = pin.offsetHeight + travel() + "px";
    inds.forEach(c => { c.style.top = wide() ? pinTop(c) + "px" : ""; });
  };
  let ticking = false;
  const frame = () => {
    ticking = false;
    const vh = innerHeight;
    if (prod) {
      const extra = travel();
      const p = clamp((top0 - prod.getBoundingClientRect().top) / (extra || 1));
      rail.style.transform = `translateX(${-p * extra}px)`;
    }
    let best = 0, bestD = Infinity;
    stats.forEach((s, i) => { const r = s.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - vh / 2); if (d < bestD) { bestD = d; best = i; } });
    stats.forEach((s, i) => s.classList.toggle("on", i === best));
    shots.forEach((s, i) => s.classList.toggle("on", i <= best));
    inds.forEach((c, i) => {
      const next = inds[i + 1] || $(".steps"); const dim = c.querySelector(".dim");
      if (!next || !wide() || reduce) { dim.style.opacity = 0; return; }
      const nr = next.getBoundingClientRect();
      dim.style.opacity = clamp((vh - nr.top) / vh) * .4;
    });
    if (mark && !reduce) {
      const r = mark.parentElement.getBoundingClientRect();
      mark.style.setProperty("--my", (1 - clamp((vh - r.top) / r.height)) * 40 + "%");
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", onScroll, { passive: true });
  onWidth(() => { sizeProd(); onScroll(); });
  addEventListener("load", () => {
    sizeProd(); frame();
    // Section heights are set above, so arriving from another page needs a second jump
    if (/^#[\w-]+$/.test(location.hash)) {
      const jump = () => $(location.hash)?.scrollIntoView({ behavior: "instant" });
      jump();
      // The web font can change line breaks above the target: jump again after it settles, unless the visitor has moved on
      let moved = false;
      ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, () => { moved = true; }, { once: true, passive: true }));
      document.fonts?.ready.then(() => setTimeout(() => { if (!moved) { sizeProd(); jump(); } }, 60));
    }
  });
  sizeProd(); frame();
  document.fonts?.addEventListener?.("loadingdone", () => { sizeProd(); onScroll(); });

  /* ---------- RFQ form: opens the visitor's email app with the request ready ----------
     Swap for Formspree / Netlify Forms / your own API when hosted. */
  const form = $("#inquiry");
  // Items picked on the products page arrive in the form ready to complete
  try {
    const picked = JSON.parse(localStorage.getItem("dmo-quote-list")) || [];
    const box = $("#f-items");
    if (box && !box.value && picked.length) box.value = picked.map(p => `- ${p} (size / grade / quantity: )`).join("\n");
  } catch {}
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `Name: ${d.get("name")}\nCompany: ${d.get("company") || "-"}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone")}\nDelivery location: ${d.get("location") || "-"}\n\nMaterials needed:\n${d.get("items")}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("RFQ — " + (d.get("company") || d.get("name")))}&body=${encodeURIComponent(body)}`;
    $("#form-note").textContent = `Your email app should open with the request ready. If it doesn't, email ${EMAIL}.`;
  });

  /* ---------- Service detail pages: questions, one open at a time ---------- */
  const faqs = $$(".fq");
  faqs.forEach(f => f.querySelector("button").addEventListener("click", () => {
    const open = !f.classList.contains("on");
    faqs.forEach(x => { const on = x === f && open; x.classList.toggle("on", on); x.querySelector("button").setAttribute("aria-expanded", on); });
  }));

  /* ---------- Contact page: office card glides down the photo with the scroll, with a soft lag ---------- */
  const card = $(".ccard");
  if (card && !reduce) {
    const wrap = card.parentElement;
    let at = null, raf = 0, last = 0;
    // Starts when the card is 40% down the screen, ends when the photo's bottom edge is in view, half a card lower
    const goal = () => {
      if (!desk()) return 0;
      const top = wrap.getBoundingClientRect().top + scrollY, from = top - innerHeight * .4, to = top + wrap.offsetHeight - innerHeight;
      return clamp((scrollY - from) / Math.max(1, to - from)) * card.offsetHeight / 2;
    };
    const glide = t => {
      const g = goal(), dt = Math.max(0, t - last) / 1000; last = t;
      at += (g - at) * (1 - Math.exp(-dt * 5));
      if (Math.abs(g - at) < .1) at = g;
      card.style.transform = at ? `translateY(${at}px)` : "";
      raf = at === g ? 0 : requestAnimationFrame(glide);
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(glide); } };
    at = goal();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    wake();
  }

  /* ---------- Contact page form: same email hand-off as the quote form ---------- */
  const cform = $("#contact-form");
  cform?.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(cform), name = `${d.get("first")} ${d.get("last")}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Website message from " + name)}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${d.get("phone")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`)}`;
    $("#c-note").textContent = `Your email app should open with the message ready to send. If it doesn't, email ${EMAIL}.`;
  });

  $("#yr").textContent = new Date().getFullYear();
}
