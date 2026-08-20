/* =====================================================
   Rehmat Bee Farm — script.js (vanilla JS, no deps)
   Sections: data, render, nav, reveal, counters,
   showcase, carousel, faq, cart, form, misc
   ===================================================== */
(function () {
  "use strict";

  /* ---------------- 1. DATA ---------------- */
  const PICKLES = [
    { id: "p1", img: "./images/mango-pickle.jpg", emoji: "🥭", name: "Homemade Mango Pickle", desc: "Raw Ratnagiri mango slices sun-cured in mustard oil with roasted masala.", weight: "500 g", price: 349, mrp: 399, rate: 4.9, badge: "Best Seller" },
    { id: "p2", img: "./images/mixed-pickle.jpg", emoji: "🫙", name: "Punjabi Mixed Pickle", desc: "Carrot, cauliflower, turnip and lime in a bold Punjabi spice blend.", weight: "500 g", price: 329, mrp: 379, rate: 4.8, badge: "Family Favourite" },
    { id: "p3", img: "./images/lemon-pickle.jpg", emoji: "🍋", name: "Lemon Pickle", desc: "Tangy Nagpur lemons aged with rock salt, hing and red chilli.", weight: "400 g", price: 279, mrp: 319, rate: 4.7, badge: "100% Natural" },
    { id: "p4", img: "./images/garlic-pickle.jpg", emoji: "🧄", name: "Garlic Pickle", desc: "Whole peeled garlic slow-cooked in spices — bold, warm and aromatic.", weight: "400 g", price: 299, mrp: 349, rate: 4.8, badge: "Small Batch" },
    { id: "p5", img: "./images/chilli-pickle.jpg", emoji: "🌶️", name: "Green Chilli Pickle", desc: "Stuffed green chillies with crushed mustard and fennel. Fiery and fresh.", weight: "350 g", price: 249, mrp: 289, rate: 4.6, badge: "Extra Spicy" }
  ];
  const HONEYS = [
    { id: "h1", img: "./images/forest-honey.jpg", emoji: "🍯", name: "Wild Forest Honey", desc: "Dark, robust honey from Satpura forest blossoms. Raw and unheated.", weight: "500 g", price: 549, mrp: 649, rate: 4.9, badge: "Best Seller" },
    { id: "h2", img: "./images/raw-honey.jpg", emoji: "🐝", name: "Raw Natural Honey", desc: "Everyday honey, cold-extracted and mesh-filtered only.", weight: "500 g", price: 399, mrp: 449, rate: 4.8, badge: "100% Natural" },
    { id: "h3", img: "./images/multifloral-honey.jpg", emoji: "🌼", name: "Multi-Floral Honey", desc: "Litchi, mustard and eucalyptus blossoms — smooth and mildly sweet.", weight: "1 kg", price: 699, mrp: 799, rate: 4.7, badge: "Value Pack" },
    { id: "h4", img: "./images/mountain-honey.jpg", emoji: "⛰️", name: "Organic Mountain Honey", desc: "High-altitude Kashmir honey. Naturally crystallises in winter.", weight: "350 g", price: 629, mrp: 699, rate: 5.0, badge: "Limited" }
  ];
  const REVIEWS = [
    { t: "The mango pickle reminded me of the homemade achar my grandmother used to make. Absolutely delicious!", n: "Priya Sharma", c: "Pune", s: 5 },
    { t: "Ordered the wild forest honey after reading about the NMR test. Thick, aromatic and clearly unprocessed.", n: "Rahul Mehta", c: "Bengaluru", s: 5 },
    { t: "Punjabi mixed pickle is exactly the taste I grew up with in Ludhiana. Packaging arrived sealed and spotless.", n: "Simran Kaur", c: "Delhi", s: 5 },
    { t: "My kids finally eat honey instead of jam. Crystallised in December and that convinced me it's real.", n: "Anitha Raghavan", c: "Chennai", s: 5 },
    { t: "Bought 12 hampers for Diwali gifting. Every single client called to ask where I got them from.", n: "Devendra Patil", c: "Nagpur", s: 5 }
  ];
  const FAQS = [
    ["Are your pickles homemade?", "Yes. Every jar is prepared by hand in our Nagpur kitchen in batches of 40–60 jars, using the same family recipes we have followed since 1998."],
    ["Do you use preservatives?", "No artificial preservatives, colours or synthetic vinegar. Cold-pressed mustard oil, rock salt and roasted spices are the only preserving agents we use."],
    ["Is your honey pure and natural?", "Our honey is raw, unheated and unblended. Each batch is tested for moisture, sugar adulteration and NMR profile before bottling, and the report number is printed on the label."],
    ["How should I store the products?", "Keep pickles in a cool, dry place and always use a dry spoon; the oil layer on top should cover the pickle. Honey needs no refrigeration — natural crystallisation is normal and reverses in warm water."],
    ["Do you provide delivery?", "We ship across India in 3–6 working days. Delivery is free on orders above ₹999, and Nagpur city orders are hand-delivered within 24 hours."],
    ["What is the shelf life?", "Pickles stay best for 12 months unopened and 6 months after opening. Honey has an indefinite shelf life; we print a best-before of 24 months as per regulation."]
  ];
  const GALLERY = [
    ["mango-pickle", "Fresh jars of mango achar"],
    ["story-kitchen", "Hand-mixing the evening batch"],
    ["forest-honey", "Raw forest honey, cold-extracted"],
    ["spices", "Stone-ground masala, roasted daily"],
    ["chilli-pickle", "Stuffed green chilli pickle"],
    ["honeycomb", "Our partner beekeepers in Satpura"],
    ["garlic-pickle", "Whole garlic slow-cooked in spices"],
    ["multifloral-honey", "Multi-floral honey, bottled fresh"]
  ];

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const inr = (n) => "₹" + n.toLocaleString("en-IN");

  /* ---------------- 2. RENDER PRODUCTS ---------------- */
  function cardHTML(p, kind) {
    return (
      '<article class="card reveal ' + (kind === "honey" ? "card--honey" : "") + '" data-tilt>' +
        '<div class="card__media"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy" width="1024" height="768" />' +
          '<em class="card__badge">' + p.badge + "</em>" +
        "</div>" +
        '<div class="card__body">' +
          "<h3>" + p.name + "</h3>" +
          '<p class="card__desc">' + p.desc + "</p>" +
          '<div class="card__meta"><span>' + p.weight + "</span>" +
            '<span class="card__rate">★ ' + p.rate.toFixed(1) + "</span></div>" +
          '<div class="card__row">' +
            '<span class="card__price">' + inr(p.price) + "<s>" + inr(p.mrp) + "</s></span>" +
            '<button class="card__btn" data-add="' + p.id + '" data-name="' + p.name + '">Add to Cart</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }
  $("#pickleGrid").innerHTML = PICKLES.map((p) => cardHTML(p, "pickle")).join("");
  $("#honeyGrid").innerHTML = HONEYS.map((p) => cardHTML(p, "honey")).join("");
  $("#galleryGrid").innerHTML = GALLERY.map(
    (g) => '<figure class="tile reveal"><img src="./images/' + g[0] + '.jpg" alt="' + g[1] + '" loading="lazy" />' +
           '<figcaption class="tile__ov">' + g[1] + "</figcaption></figure>"
  ).join("");
  $("#acc").innerHTML = FAQS.map(
    (f) => '<div class="acc__item reveal"><button class="acc__q">' + f[0] + "<i>+</i></button>" +
           '<div class="acc__a"><p>' + f[1] + "</p></div></div>"
  ).join("");
  $("#tTrack").innerHTML = REVIEWS.map(
    (r) => '<div class="slide"><div class="slide__stars">' + "★".repeat(r.s) + "</div>" +
      '<p class="slide__text">“' + r.t + '”</p>' +
      '<div class="slide__who"><span class="slide__ini">' + r.n.split(" ").map((x) => x[0]).join("") + "</span>" +
      '<span class="slide__meta"><b>' + r.n + "</b>" + r.c + "</span></div></div>"
  ).join("");
  $("#tDots").innerHTML = REVIEWS.map((_, i) => '<button class="dot' + (i ? "" : " is-active") + '" data-i="' + i + '"></button>').join("");
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- 3. NAV ---------------- */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    $$(".navlink", links).forEach((a, i) => (a.style.transitionDelay = open ? i * 45 + "ms" : "0ms"));
  });
  $$(".navlink").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      burger.classList.remove("is-open");
    })
  );

  const sections = $$("main section[id]");
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-stuck", y > 12);
    // scroll progress
    const h = document.documentElement.scrollHeight - innerHeight;
    $("#scrollProgress").style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    // back to top
    $("#toTop").classList.toggle("show", y > 600);
    // active link
    let cur = sections[0] ? sections[0].id : "";
    sections.forEach((s) => { if (s.offsetTop - 140 <= y) cur = s.id; });
    $$(".navlink").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + cur));
    // parallax
    $$("[data-parallax]").forEach((el) => {
      el.style.setProperty("transform", "translateY(" + y * parseFloat(el.dataset.parallax) + "px)");
    });
  }
  window.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();

  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------------- 4. SCROLL REVEAL ---------------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const sibs = Array.from(e.target.parentElement.children);
      e.target.style.transitionDelay = Math.min(sibs.indexOf(e.target) * 90, 450) + "ms";
      e.target.classList.add("in");
      io.unobserve(e.target);
    }),
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------------- 5. COUNTERS ---------------- */
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, t0 = performance.now(), dur = 1500;
    (function tick(t) {
      const k = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * eased).toLocaleString("en-IN");
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
    cio.unobserve(el);
  }), { threshold: 0.5 });
  $$(".counter").forEach((el) => cio.observe(el));

  /* ---------------- 6. SHOWCASE SWITCHER ---------------- */
  const pill = $("#switchPill");
  function movePill(btn) {
    pill.style.left = btn.offsetLeft + "px";
    pill.style.width = btn.offsetWidth + "px";
  }
  $$(".switcher__btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".switcher__btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      movePill(btn);
      $$(".panel").forEach((p) => p.classList.remove("is-active"));
      $("#panel-" + btn.dataset.panel).classList.add("is-active");
    })
  );
  window.addEventListener("load", () => movePill($(".switcher__btn.is-active")));
  window.addEventListener("resize", () => movePill($(".switcher__btn.is-active")));
  movePill($(".switcher__btn.is-active"));

  /* ---------------- 7. TESTIMONIAL CAROUSEL ---------------- */
  let idx = 0, timer = null;
  const track = $("#tTrack"), dots = $$("#tDots .dot");
  function go(i) {
    idx = (i + REVIEWS.length) % REVIEWS.length;
    track.style.transform = "translateX(-" + idx * 100 + "%)";
    dots.forEach((d, k) => d.classList.toggle("is-active", k === idx));
  }
  const play = () => (timer = setInterval(() => go(idx + 1), 5000));
  const stop = () => clearInterval(timer);
  $("#tNext").addEventListener("click", () => { go(idx + 1); stop(); play(); });
  $("#tPrev").addEventListener("click", () => { go(idx - 1); stop(); play(); });
  dots.forEach((d) => d.addEventListener("click", () => { go(+d.dataset.i); stop(); play(); }));
  const car = $("#carousel");
  car.addEventListener("mouseenter", stop);
  car.addEventListener("mouseleave", play);
  play();

  /* ---------------- 8. FAQ ACCORDION ---------------- */
  $$(".acc__q").forEach((q) =>
    q.addEventListener("click", () => {
      const item = q.parentElement, body = $(".acc__a", item), open = item.classList.contains("is-open");
      $$(".acc__item").forEach((it) => { it.classList.remove("is-open"); $(".acc__a", it).style.maxHeight = 0; });
      if (!open) { item.classList.add("is-open"); body.style.maxHeight = body.scrollHeight + "px"; }
    })
  );

  /* ---------------- 9. CART (localStorage) ---------------- */
  const KEY = "rehmat_cart";
  const readCart = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  let cart = readCart();
  function paintCart() {
    const n = Object.values(cart).reduce((a, b) => a + b, 0);
    $("#cartCount").textContent = n;
    $("#cartBtn").classList.remove("bump");
    void $("#cartBtn").offsetWidth;
    $("#cartBtn").classList.add("bump");
  }
  paintCart();
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 2400);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    cart[b.dataset.add] = (cart[b.dataset.add] || 0) + 1;
    localStorage.setItem(KEY, JSON.stringify(cart));
    paintCart();
    b.textContent = "Added ✓";
    b.classList.add("added");
    setTimeout(() => { b.textContent = "Add to Cart"; b.classList.remove("added"); }, 1400);
    toast(b.dataset.name + " added to your basket");
  });
  $("#cartBtn").addEventListener("click", () => {
    const n = Object.values(cart).reduce((a, b) => a + b, 0);
    toast(n ? n + " item(s) in your basket — checkout coming soon" : "Your basket is empty");
  });

  /* ---------------- 10. CONTACT FORM ---------------- */
  const form = $("#contactForm");
  const rules = {
    name: (v) => (v.trim().length < 2 ? "Please enter your name." : ""),
    email: (v) => (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) ? "Enter a valid email address." : ""),
    phone: (v) => (!/^[0-9+\-\s]{10,15}$/.test(v.trim()) ? "Enter a valid phone number." : ""),
    message: (v) => (v.trim().length < 10 ? "Tell us a little more (10+ characters)." : "")
  };
  function validateField(input) {
    const msg = rules[input.name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!msg);
    $("small", field).textContent = msg;
    return !msg;
  }
  $$("#contactForm input, #contactForm textarea").forEach((i) =>
    i.addEventListener("input", () => { if (i.closest(".field").classList.contains("invalid")) validateField(i); })
  );
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = $$("#contactForm input, #contactForm textarea").map(validateField).every(Boolean);
    if (!ok) return;
    form.reset();
    $("#formOk").classList.add("show");
    toast("Message sent — we'll reply within a day 🌿");
    setTimeout(() => $("#formOk").classList.remove("show"), 6000);
  });

  /* ---------------- 11. MICRO-INTERACTIONS ---------------- */
  // ripple
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const r = btn.getBoundingClientRect(), s = document.createElement("span");
    s.className = "ripple";
    s.style.width = s.style.height = Math.max(r.width, r.height) * 0.6 + "px";
    s.style.left = e.clientX - r.left - Math.max(r.width, r.height) * 0.3 + "px";
    s.style.top = e.clientY - r.top - Math.max(r.width, r.height) * 0.3 + "px";
    btn.appendChild(s);
    setTimeout(() => s.remove(), 620);
  });

  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (fine) {
    // magnetic buttons
    $$(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform =
          "translate(" + (e.clientX - r.left - r.width / 2) * 0.18 + "px," +
          ((e.clientY - r.top - r.height / 2) * 0.18 - 3) + "px)";
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
    // product card tilt
    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
        el.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-6px)";
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }
})();
