// Product catalogue. Edit CATALOGUE to add, remove or reword products.
// Each item: [name, short description, drawing]. Drawings are SVG shapes in a 120 x 80 box; class "a" is the blue line.
{
  const bow = '<path d="M28 40v28l64-28v28z"/>', stemWheel = '<path class="a" d="M60 54V18M44 18h32"/>';
  const plate = '<path d="M50 10h12v60H50zM46 22h4v36h-4z"/><path class="a" d="M40 16h32M40 64h32"/>';
  const box = '<path d="M22 18h76v46H22z"/>';
  const CATALOGUE = [
    { id: "flanges", t: "Flanges", img: "product-2", d: "Forged flanges in carbon, stainless and alloy steel, supplied by size, pressure class and facing.", std: ["ASME B16.5", "ASME B16.47", "MSS SP-44"], items: [
      ["Weld neck", "Tapered hub, butt-welded. For high pressure and critical lines.", plate + '<path d="M62 24l20 8h22v16H82l-20 8"/>'],
      ["Slip-on", "Slides over the pipe and is fillet-welded. Quick to align.", plate + '<path d="M62 26h12v28H62M74 32h30v16H74"/><path stroke-dasharray="3 3" d="M52 32h22M52 48h22"/>'],
      ["Blind", "Solid disc for closing off line ends and vessel openings.", '<path d="M50 10h18v60H50zM46 22h4v36h-4z"/><path class="a" d="M40 16h38M40 64h38"/><path d="M50 30l18-18M50 48l18-18M50 66l18-18"/>'],
      ["Socket weld", "Recessed bore for small, high-pressure piping.", plate + '<path d="M62 24h18v32H62M80 32h24v16H80"/><path stroke-dasharray="3 3" d="M70 32v16M70 32h10M70 48h10"/>'],
      ["Threaded", "Screwed connection where welding on site isn't practical.", plate + '<path d="M62 24h16v32H62M78 32h26v16H78"/><path d="M58 32l3 3 3-3 3 3 3-3 3 3 3-3M58 48l3-3 3 3 3-3 3 3 3-3 3 3"/>'],
      ["Lap joint", "Loose backing flange with a stub end. Easy bolt alignment.", '<path d="M54 10h12v18H54zM54 52h12v18H54z"/><path class="a" d="M42 16h34M42 64h34"/><path d="M44 22h5v10h55v16H49v10h-5z"/>']
    ]},
    { id: "valves", t: "Valves", img: "product-3", d: "Manual and actuated valves for oil, gas, water and process service, with flanged, threaded or welded ends.", std: ["API 6D", "API 600", "ASME B16.34"], items: [
      ["Gate valves", "Full-bore on/off isolation with low pressure drop.", bow + stemWheel],
      ["Globe valves", "Throttling and accurate flow control.", bow + stemWheel + '<circle cx="60" cy="54" r="7" fill="currentColor"/>'],
      ["Ball valves", "Quarter-turn, tight shut-off for oil and gas.", '<path d="M28 40v28l24-10M92 40v28L68 58M28 40l24 10M92 40L68 50"/><circle cx="60" cy="54" r="10"/><path class="a" d="M60 44V28h32"/>'],
      ["Check valves", "Stops reverse flow and protects pumps.", '<path d="M28 34v36M92 34v36M28 70l64-36"/><circle cx="28" cy="34" r="4" fill="currentColor"/><path class="a" d="M36 20h44M72 14l8 6-8 6"/>'],
      ["Butterfly valves", "Compact and light for larger line sizes.", '<path d="M36 34v36M84 34v36M44 66l32-28"/><circle cx="60" cy="52" r="5" fill="currentColor"/><path class="a" d="M60 47V20h28"/>'],
      ["Needle valves", "Fine control for instrument and sampling lines.", bow + '<path class="a" d="M60 54l-6-16h12zM60 38V16M50 16h20"/>']
    ]},
    { id: "pipes", t: "Pipes & fittings", img: "product-1", d: "Line and process pipe with matching fittings, supplied by size, schedule and grade.", std: ["ASTM A106", "API 5L", "ASME B16.9"], items: [
      ["Seamless pipe", "Carbon, stainless and alloy grades for pressure service.", '<ellipse cx="26" cy="40" rx="9" ry="18"/><ellipse cx="26" cy="40" rx="5" ry="12"/><path d="M26 22h70a9 18 0 010 36H26"/>'],
      ["Welded pipe", "ERW and LSAW pipe for lines and structures.", '<ellipse cx="26" cy="40" rx="9" ry="18"/><ellipse cx="26" cy="40" rx="5" ry="12"/><path d="M26 22h70a9 18 0 010 36H26"/><path class="a" d="M35 38h70"/>'],
      ["Elbows", "45° and 90°, long and short radius.", '<path d="M28 72V52a36 36 0 0136-36h32M52 72V54a14 14 0 0114-14h30"/><path class="a" d="M24 72h32M96 12v32"/>'],
      ["Tees", "Equal and reducing branch connections.", '<path d="M20 22h80M20 48h28v24M100 48H72v24"/><path class="a" d="M20 18v34M100 18v34M44 72h32"/>'],
      ["Reducers", "Concentric and eccentric size changes.", '<path d="M22 14h20l34 14h22M22 66h20l34-14h22"/><path class="a" d="M22 10v60M98 24v32"/>'],
      ["Caps & couplings", "End caps, couplings, unions and nipples.", '<path d="M38 14h18a30 26 0 010 52H38"/><path class="a" d="M38 10v60"/>']
    ]},
    { id: "accessories", t: "Piping accessories", img: "product-4", d: "The small parts that hold a line together and keep it tight.", std: ["ASTM A193", "ASTM A194", "ASME B16.20"], items: [
      ["Stud bolts & nuts", "Alloy and stainless studs, supplied with matching nuts.", '<path d="M14 34h92v12H14zM30 26h14v28H30zM76 26h14v28H76z"/><path class="a" d="M50 34l4 12M58 34l4 12M66 34l4 12"/>'],
      ["Gaskets", "Spiral wound, ring joint and non-asbestos sheet.", '<circle cx="60" cy="40" r="30"/><circle cx="60" cy="40" r="17"/><circle class="a" cx="60" cy="40" r="23"/>'],
      ["Spectacle blinds", "Spades and spacers for positive isolation.", '<circle cx="36" cy="40" r="22"/><circle cx="84" cy="40" r="22"/><circle class="a" cx="84" cy="40" r="14"/>'],
      ["Strainers", "Y and basket types to protect pumps and valves.", '<path d="M20 24h80v20H72L52 72 38 60l12-16H20z"/><path class="a" d="M54 46L44 60M60 48L49 65"/>'],
      ["Clamps & supports", "U-bolts, clamps, shoes and hangers.", '<path d="M36 62V36a24 24 0 0148 0v26M26 62h68"/><circle class="a" cx="60" cy="37" r="17"/>'],
      ["Expansion joints", "Bellows that absorb movement and vibration.", '<path d="M18 24h16M18 56h16M86 24h16M86 56h16M34 20v40M86 20v40"/><path class="a" d="M34 24q5-10 10 0t10 0 10 0 11 0 11 0M34 56q5 10 10 0t10 0 10 0 11 0 11 0"/>']
    ]},
    { id: "locks", t: "Locks & safety hardware", img: "product-5", d: "Lockout and security hardware for plants, stores and sites.", std: [], items: [
      ["Safety padlocks", "Keyed alike, keyed different or master keyed.", '<path d="M38 36h44v34H38z"/><path class="a" d="M46 36V24a14 14 0 0128 0v12"/><path d="M60 50v8"/>'],
      ["Lockout hasps", "Several locks on one isolation point.", '<path d="M40 34h40v38H40zM48 34V22a12 12 0 0124 0v12"/><g class="a"><circle class="a" cx="50" cy="46" r="3"/><circle class="a" cx="70" cy="46" r="3"/><circle class="a" cx="50" cy="60" r="3"/><circle class="a" cx="70" cy="60" r="3"/></g>'],
      ["Valve lockouts", "Covers that hold valves in a safe position.", '<circle cx="60" cy="40" r="28"/><path d="M60 12v56M32 40h56"/><path class="a" d="M52 36h16v13H52zM55 36v-4a5 5 0 0110 0v4"/>'],
      ["Door & gate locks", "Heavy-duty locks for stores and perimeters.", '<path d="M34 12h34v56H34z"/><circle cx="51" cy="28" r="6"/><path class="a" d="M51 28h34v8M51 48v8"/>']
    ]},
    { id: "radiators", t: "Industrial radiators", img: "product-6", d: "Cooling equipment for engines, generators and process units.", std: [], items: [
      ["Generator radiators", "Complete radiators matched to your set.", box + '<path d="M22 28h76M22 54h76M50 18v-6h20v6"/><path class="a" d="M32 28v26M42 28v26M52 28v26M62 28v26M72 28v26M82 28v26"/>'],
      ["Engine radiators", "For trucks, plant and industrial engines.", box + '<circle cx="60" cy="41" r="19"/><path class="a" d="M60 41l-6-16M60 41l17 2M60 41L48 53"/><circle cx="60" cy="41" r="3"/>'],
      ["Oil coolers", "Air and water-cooled units.", '<path d="M18 28h84v24H18zM30 28V16M90 52v12"/><path class="a" d="M26 36h68M26 44h68"/>'],
      ["Cores & spares", "Replacement cores, tanks, hoses and caps.", '<path d="M30 14h60v52H30z"/><path class="a" d="M30 24l10 6 10-6 10 6 10-6 10 6 10-6M30 40l10 6 10-6 10 6 10-6 10 6 10-6M30 56l10 6 10-6 10 6 10-6 10 6 10-6"/>']
    ]},
    { id: "equipment", t: "Heavy-duty equipment", img: "product-7", d: "Industrial equipment sourced for operations, projects and shutdowns.", std: [], items: [
      ["Generators", "Diesel and gas sets for site and standby power.", '<path d="M16 26h88v36H16zM16 62v6h88v-6M28 26v-8h14v8"/><path class="a" d="M64 32l-10 13h12L56 57"/>'],
      ["Compressors", "Portable and stationary air compressors.", '<rect x="18" y="38" width="84" height="26" rx="13"/><path d="M32 64v8M88 64v8M38 38V22h22v16"/><circle class="a" cx="78" cy="28" r="10"/><path class="a" d="M60 28h8"/>'],
      ["Pumps", "Transfer, process and dewatering pumps.", '<circle cx="46" cy="42" r="22"/><path d="M46 20h26v-8M68 42h36M80 32h24v20H80zM30 70h70"/><circle class="a" cx="46" cy="42" r="8"/>'],
      ["Lifting equipment", "Hoists, slings, shackles and lifting gear.", '<path d="M44 10h32v18H44zM60 28v12"/><path class="a" d="M60 40a13 13 0 11-13 13"/>']
    ]}
  ];

  const KEY = "dmo-quote-list";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  let list = read();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => s.replace(/&/g, "&amp;");
  const label = (c, n) => `${c.t}: ${n}`;

  $("#cat").innerHTML = CATALOGUE.map((c, i) => `
    <section class="cat" id="${c.id}">
      <div class="cat-l"><div class="cat-s">
        <div class="cat-img" data-img><img class="ph" loading="${i ? "lazy" : "eager"}" decoding="async" src="img/${c.img}.webp" alt="${esc(c.t)}"></div>
        <div class="sub"><i></i><span>${String(i + 1).padStart(2, "0")}.</span></div>
        <h2>${esc(c.t)}</h2><p>${c.d}</p>
        ${c.std.length ? `<div class="tags">${c.std.map(s => `<span>${s}</span>`).join("")}</div>` : ""}
      </div></div>
      <div class="tiles">${c.items.map(([n, d, svg]) => `
        <article class="tile" data-find="${esc(`${c.t} ${n} ${d}`).toLowerCase()}">
          <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true">${svg}</svg>
          <h3>${esc(n)}</h3><p>${d}</p>
          <button class="add" type="button" data-item="${esc(label(c, n))}" aria-pressed="false"><span>Add to quote</span><i aria-hidden="true"></i></button>
        </article>`).join("")}</div>
    </section>`).join("");

  $("#filters").innerHTML = [["all", "All"], ...CATALOGUE.map(c => [c.id, c.t])].map(([id, t], i) => `<button type="button" data-f="${id}" aria-pressed="${!i}">${esc(t)}</button>`).join("");
  $("#n-types").dataset.count = $("#n-types").textContent = CATALOGUE.reduce((n, c) => n + c.items.length, 0);

  /* ---------- Filter and search ---------- */
  let cat = "all";
  const q = $("#q");
  const apply = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let hits = 0;
    $$(".cat").forEach(s => {
      let n = 0;
      s.querySelectorAll(".tile").forEach(t => { const ok = words.every(w => t.dataset.find.includes(w)); t.hidden = !ok; n += ok; });
      s.hidden = (cat !== "all" && s.id !== cat) || !n;
      if (!s.hidden) hits += n;
    });
    $("#none").hidden = hits > 0;
    $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === cat));
  };
  const toTop = () => { const y = $("#cat").getBoundingClientRect().top + scrollY - $(".bar").offsetHeight; if (scrollY > y) scrollTo({ top: y, behavior: "instant" }); };
  $("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { cat = b.dataset.f; apply(); toTop(); } });
  q.addEventListener("input", () => { cat = "all"; apply(); toTop(); });
  $("#reset").addEventListener("click", () => { q.value = ""; cat = "all"; apply(); });

  /* ---------- Quote list: carried over to the form on the home page ---------- */
  const paint = () => {
    $$(".add").forEach(b => { const on = list.includes(b.dataset.item); b.setAttribute("aria-pressed", on); b.firstElementChild.textContent = on ? "Added" : "Add to quote"; });
    $("#tray").classList.toggle("on", list.length > 0);
    $("#tray-n").innerHTML = `${list.length} ${list.length === 1 ? "item" : "items"}<span class="tl"> in your quote list</span>`;
  };
  $("#cat").addEventListener("click", e => {
    const b = e.target.closest(".add"); if (!b) return;
    const it = b.dataset.item;
    list = list.includes(it) ? list.filter(x => x !== it) : [...list, it];
    save(); paint();
  });
  $("#tray-clear").addEventListener("click", () => { list = []; save(); paint(); });
  // Coming back with the browser's Back button can show an old copy of the page
  addEventListener("pageshow", () => { list = read(); paint(); });
  paint();
}
