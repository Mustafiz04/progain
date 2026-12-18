/* =====================================================================
   EDIT HERE: business details. Everything on the page uses these.
   ===================================================================== */
const CONFIG = {
  brand: "Progain",
  person: "Shakir Sharfuddin",
  role: "Vice President",
  whatsapp: "919629297806",           // country code + number, digits only
  phone: "+91 96292 97806",
  email: "shakir@theprogain.com",
  website: "www.theprogain.com",
  address: "Innov8 Coworking Space, Graphix Tower, Tower 2, Block A, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309",
  cities: "Delhi · Mumbai · Bangalore",
};

/* =====================================================================
   GIFT KITS (from the Progain corporate gifting collection)
   cat: preonboarding | newjoinee | appreciation | conference | milestone
   ===================================================================== */
const KITS = [
  { name: "Goal Getter", cat: "preonboarding", img: "kit-goal-getter.jpg", box: "Gift box – 10 × 10 in",
    items: ["French Earl Grey green tea", "SS mug – 350 ml", "A5 textured notebook", "Gourmet blueberry chocolate – 50 g"] },
  { name: "Tech Tidy", cat: "preonboarding", img: "kit-tech-tidy.jpg", box: "Gift box – 10 × 10 in",
    items: ["Foldable tech organiser – 8.5 × 8.5 in", "Bamboo coffee mug with flip-top lid and grip – 250 ml", "Hershey's blueberry chocolate – 33.3 g"] },
  { name: "Rise & Grind", cat: "newjoinee", img: "kit-rise-and-grind.jpg", box: "Gift box – 10 × 10 in",
    items: ["SS mug – 350 ml", "Marble stationery cube", "Ballpoint pen with sleeve", "SS vacuum flask with straw – 500 ml", "Ferrero Rocher – 50 g"] },
  { name: "Corporate Starter Kit", cat: "newjoinee", img: "kit-corporate-starter.jpg", box: "Packed inside the backpack, then a carton",
    items: ["Urban Tribe Aston 15.6 in laptop backpack with rain cover", "A5 PU hard-cover spiral notebook", "Viro ball pen with wire clip", "Loyka Almond Brittle Gold – 3 pcs, 43.5 g", "Sipper bottle – 750 ml"] },
  { name: "Welcome To Team", cat: "newjoinee", img: "kit-welcome-to-team.jpg", box: "Gift box – 10 × 10 in",
    items: ["Sipper bottle – 750 ml", "White ceramic mug", "Black stationery cube", "Ball pen with sleeve", "Chocolate cookies in acetate box"] },
  { name: "New Beginnings", cat: "newjoinee", img: "kit-new-beginnings.jpg", box: "Gift box – 12 × 15 in",
    items: ["Handcrafted to-do spiral notepad", "Ballpoint pen with sleeve", "Mobile and tablet holder", "Travel sipper with metal straw – 1200 ml", "Dual-sided light-up logo charging cable (iOS, Micro USB, Type-C)"] },
  { name: "NextGen Essentials", cat: "newjoinee", img: "kit-nextgen-essentials.jpg", box: "Gift box – 10 × 10 in",
    items: ["boAt Nirvana Iris wireless earbuds (noise cancellation, 120 hr playback)", "Adjustable foldable phone stand", "Blue Tokai Easy Pour sachets – 2 pcs", "Double-wall SS travel mug – 300 ml"] },
  { name: "Digital Welcome Box", cat: "appreciation", img: "kit-digital-welcome-box.jpg", box: "Gift box – 10 × 10 in",
    items: ["boAt Immortal 121 Bluetooth gaming earbuds", "Double-wall SS mug – 350 ml", "Ferrero Rocher – 50 g", "SS vacuum flask with straw – 500 ml"] },
  { name: "Sustainable Beginnings II", cat: "conference", img: "kit-sustainable-beginnings.jpg", box: "Felt bag with handle and zipper",
    items: ["Bamboo vacuum flask – 400 ml", "Plantable spiral notepad", "Plantable pencils – 2 pcs", "Cork potli with chocolates – 6 pcs"] },
  { name: "Berry-licious", cat: "milestone", img: "kit-berry-licious.jpg", box: "Gift box – 10 × 10 in",
    items: ["Ceramic cup & saucer set", "Gourmet cranberry & chilli chocolate – 35 g", "Bottle-shaped bag with cranberry – 50 g", "Detox cinnamon green tea – 100 g", "Cranberry & almond nuts and seeds bar – 30 g"] },
];

const CLIENTS = [
  ["bain", "Bain & Company"], ["mckinsey", "McKinsey & Company"], ["bank-of-america", "Bank of America"], ["itc", "ITC"],
  ["zomato", "Zomato"], ["swiggy", "Swiggy"], ["meesho", "Meesho"], ["delhivery", "Delhivery"], ["bigbasket", "bigbasket"],
  ["cultfit", "cult.fit"], ["sugarfit", "sugar.fit"], ["golds-gym", "Gold's Gym"], ["thyrocare", "Thyrocare"],
  ["mamaearth", "Mamaearth"], ["physicswallah", "Physics Wallah"], ["eatclub", "EatClub"], ["indian-railways", "Indian Railways"],
];

/* ===================================================================== */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const waLink = text => `https://wa.me/${CONFIG.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CATS = { preonboarding: "Pre-onboarding", newjoinee: "New joinee kit", appreciation: "Employee appreciation", conference: "Conference gift", milestone: "Milestone gift" };

/* Contact details */
$$(".js-wa").forEach(a => { a.href = waLink(`Hi ${CONFIG.brand}, I'd like to know more about your corporate gifting.`); a.target = "_blank"; a.rel = "noopener"; });
$$(".js-phone").forEach(a => { a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); a.textContent = CONFIG.phone; });
$$(".js-email").forEach(a => { a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
$$(".js-web").forEach(a => { a.href = "https://" + CONFIG.website; a.textContent = CONFIG.website; });
$$(".js-address").forEach(el => el.textContent = CONFIG.address);
$$(".js-cities").forEach(el => el.textContent = CONFIG.cities);
$$(".js-person").forEach(el => el.textContent = CONFIG.person);
$$(".js-role").forEach(el => el.textContent = CONFIG.role);
$("#year").textContent = new Date().getFullYear();

/* Client logos (listed twice for a seamless loop) */
const logos = CLIENTS.map(([f, n]) => `<img src="images/clients/${f}.jpg" alt="${esc(n)}" loading="lazy">`).join("");
$("#logoTrack").innerHTML = logos + logos.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');

/* Gift kits */
const grid = $("#kitGrid");
function render(cat) {
  const list = cat === "all" ? KITS : KITS.filter(k => k.cat === cat);
  $$(".chip").forEach(c => c.classList.toggle("active", c.dataset.filter === cat));
  $("#filterNote").textContent = `${list.length} kit${list.length === 1 ? "" : "s"}`;
  grid.innerHTML = list.map((k, i) => `
    <article class="kit" style="animation-delay:${i * 40}ms">
      <div class="kit-media"><img src="images/${k.img}" alt="${esc(k.name)} gift kit" loading="lazy"><span class="badge">${CATS[k.cat]}</span></div>
      <h3>${esc(k.name)}</h3>
      <p class="inside">What's inside</p>
      <ul>${k.items.map(it => `<li>${esc(it)}</li>`).join("")}</ul>
      <p class="pack">${esc(k.box)} · customised message notecard</p>
      <button class="enq js-enquire" data-name="${esc(k.name)}" data-cat="${k.cat}">Enquire about this kit →</button>
    </article>`).join("") + `
    <article class="kit kit-custom">
      <p class="kicker light">Bespoke</p>
      <h3>Build a kit around your brand</h3>
      <p>Don't see the right fit? Tell us the occasion, budget and quantity. We'll curate, customise and brand a kit just for your team or clients.</p>
      <a href="#contact" class="btn btn-white">Request a custom kit</a>
    </article>`;
}
$("#filters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) render(b.dataset.filter); });
$$(".occ[data-filter]").forEach(o => o.addEventListener("click", () => render(o.dataset.filter)));
render("all");

/* Enquire on a kit → prefill form */
const occMap = { preonboarding: "Pre-onboarding", newjoinee: "New hire", appreciation: "Team appreciation", conference: "Conference kits", milestone: "Work anniversary" };
grid.addEventListener("click", e => {
  const b = e.target.closest(".js-enquire"); if (!b) return;
  $("#messageField").value = `We're interested in the "${b.dataset.name}" kit.`;
  $("#occasionSelect").value = occMap[b.dataset.cat];
  $("#contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => $("#enquiryForm [name=name]").focus({ preventScroll: true }), 600);
});

/* Enquiry form → WhatsApp or email */
const form = $("#enquiryForm");
let via = "whatsapp";
$$("[data-via]", form).forEach(b => b.addEventListener("click", () => { via = b.dataset.via; }));
form.addEventListener("submit", e => {
  e.preventDefault();
  const note = $("#formNote");
  const bad = $$("input[required]", form).filter(i => !i.checkValidity());
  $$("input", form).forEach(i => i.classList.toggle("invalid", bad.includes(i)));
  if (bad.length) { note.textContent = "Please add your name and a valid phone number."; note.classList.add("error"); bad[0].focus(); return; }
  note.classList.remove("error");
  const d = Object.fromEntries(new FormData(form));
  const lines = [
    `Name: ${d.name}`, d.company && `Company: ${d.company}`, `Phone: ${d.phone}`, d.email && `Email: ${d.email}`,
    `Occasion: ${d.occasion}`, d.qty && `Quantity: ${d.qty}`, d.message && `Message: ${d.message}`,
  ].filter(Boolean);
  if (via === "email") {
    note.textContent = `Opening your email app… If nothing opens, write to ${CONFIG.email}.`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`Gifting enquiry: ${d.occasion}${d.company ? " – " + d.company : ""}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
  } else {
    note.textContent = "Opening WhatsApp…";
    window.open(waLink(`New enquiry for ${CONFIG.brand}\n` + lines.join("\n")), "_blank", "noopener");
  }
});

/* Occasions scroller arrows */
const track = $("#occTrack");
const step = dir => track.scrollBy({ left: dir * (track.firstElementChild.offsetWidth + 16), behavior: "smooth" });
$("#occPrev").addEventListener("click", () => step(-1));
$("#occNext").addEventListener("click", () => step(1));
track.addEventListener("keydown", e => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

/* Mobile menu */
const nav = $("#nav"), menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .1 });
$$(".head, .about, .why, .split, .merch, .more, .steps, .proc-hero, .proc-cats, .proc-features, .proc-app, .compare, .faq, .contact-in").forEach(el => { el.classList.add("reveal"); io.observe(el); });
}
