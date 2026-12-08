/* ============ EDIT HERE ============ */
// Phone number WITH country code, digits only. Example: "919876543210". Leave "" until confirmed.
const WHATSAPP_NUMBER = "";
const CALL_NUMBER = "";          // Example: "+919876543210"

// Prices: type a number (e.g. price: 499) to show "Starting ₹499". Leave "" to show "Price on request".
const PRODUCTS = [
  { name: "Customized Photo Frames", img: "p-frame",       price: "" },
  { name: "Personalized Mugs",       img: "p-mug",         price: "" },
  { name: "Customized Cushions",     img: "p-cushion",     price: "" },
  { name: "LED Photo Frames",        img: "p-led",         price: "" },
  { name: "Birthday Gifts",          img: "p-birthday",    price: "" },
  { name: "Anniversary Gifts",       img: "p-anniversary", price: "" },
  { name: "Couple Gifts",            img: "g6",            price: "" },
  { name: "Personalized Keychains",  img: "p-keychain",    price: "" },
  { name: "Gift Hampers",            img: "p-hamper",      price: "" },
  { name: "Special Occasion Gifts",  img: "g7",            price: "" }
];

// Add ONLY real customer reviews here, e.g. { name: "Customer name", stars: 5, text: "Their words" }
const REVIEWS = [];
/* =================================== */

const $ = s => document.querySelector(s);
const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 3200); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const priceText = p => p === "" || p == null ? "Price on request" : "Starting ₹" + p;

function waLink(text) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
function openWA(text) {
  if (!WHATSAPP_NUMBER) toast("Store number not added yet. Pick the store contact in WhatsApp to send.");
  window.open(waLink(text), "_blank", "noopener");
}

/* products */
$("#productGrid").innerHTML = PRODUCTS.map((p, i) => `
  <article class="card reveal">
    <div class="pic"><img src="images/${p.img}.jpg" alt="${esc(p.name)}" loading="lazy"></div>
    <div class="info"><h3>${esc(p.name)}</h3><span class="price">${priceText(p.price)}</span>
    <button class="btn" data-enq="${i}">Enquire</button></div>
  </article>`).join("");
$("#eProduct").innerHTML = '<option value="">Select a product (optional)</option>' + PRODUCTS.map(p => `<option>${esc(p.name)}</option>`).join("");
$("#productGrid").addEventListener("click", e => {
  const b = e.target.closest("[data-enq]"); if (!b) return;
  const p = PRODUCTS[b.dataset.enq];
  openWA(`Hello Mahek Customize Gift Hub! I am interested in: ${p.name}${p.price !== "" ? " (₹" + p.price + ")" : ""}. Please share details.`);
});

/* gallery + lightbox */
$("#galleryGrid").innerHTML = ["g1","g2","g3","g4","g5","g6","g7","g8"].map((g, i) => `<img class="reveal" src="images/${g}.jpg" alt="Custom gift creation ${i + 1}" loading="lazy">`).join("");
const lb = $("#lightbox");
$("#galleryGrid").addEventListener("click", e => { if (e.target.tagName === "IMG") { lb.querySelector("img").src = e.target.src; lb.classList.add("on"); } });
lb.addEventListener("click", () => lb.classList.remove("on"));
document.addEventListener("keydown", e => e.key === "Escape" && lb.classList.remove("on"));

/* WhatsApp buttons */
document.querySelectorAll("[data-wa]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault(); openWA("Hello Mahek Customize Gift Hub! I would like to know more about your personalized gifts.");
}));
$("#enquiry").addEventListener("submit", e => {
  e.preventDefault();
  const prod = $("#eProduct").value, msg = $("#eMsg").value.trim();
  openWA(`Hello Mahek Customize Gift Hub!\nName: ${$("#eName").value}\n${prod ? "Product: " + prod + "\n" : ""}${msg ? "Details: " + msg : ""}`);
});
$("#callBtn").addEventListener("click", e => {
  e.preventDefault();
  CALL_NUMBER ? (location.href = "tel:" + CALL_NUMBER) : toast("Phone number will be added soon. Please use WhatsApp.");
});

/* reviews: only real ones, otherwise an honest empty state */
const rc = $("#reviewCard"); let ri = 0, timer;
function showReview() {
  if (!REVIEWS.length) {
    rc.innerHTML = '<span class="stars">☆☆☆☆☆</span><q>Our first happy customer stories are coming soon.</q><small>Bought a gift from us? Share your experience below.</small>';
    return;
  }
  const r = REVIEWS[ri];
  rc.style.animation = "none"; rc.offsetHeight; rc.style.animation = "";
  rc.innerHTML = `<span class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span><q>${esc(r.text)}</q><small>— ${esc(r.name)}</small>`;
  $("#dots").innerHTML = REVIEWS.map((_, i) => `<i class="${i === ri ? "on" : ""}" data-i="${i}"></i>`).join("");
}
if (REVIEWS.length > 1) {
  $("#reviewNav").hidden = false;
  const go = n => { ri = (n + REVIEWS.length) % REVIEWS.length; showReview(); };
  $("#prevR").onclick = () => go(ri - 1); $("#nextR").onclick = () => go(ri + 1);
  $("#dots").onclick = e => e.target.dataset.i && go(+e.target.dataset.i);
  timer = setInterval(() => go(ri + 1), 6000);
}
showReview();
$("#reviewForm").addEventListener("submit", e => {
  e.preventDefault();
  openWA(`Hello Mahek Customize Gift Hub! My review:\nName: ${$("#rName").value}\nRating: ${$("#rStars").value}/5\n${$("#rText").value}`);
  e.target.reset();
});

/* nav */
const burger = $("#burger"), links = $("#links");
burger.onclick = () => { burger.classList.toggle("open"); links.classList.toggle("open"); };
links.addEventListener("click", e => { if (e.target.tagName === "A") { burger.classList.remove("open"); links.classList.remove("open"); } });
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 20), { passive: true });
const secs = [...document.querySelectorAll("main section, section[id]")];
const spy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach(s => spy.observe(s));

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });

/* hero sparkles */
$("#sparkles").innerHTML = Array.from({ length: 22 }, () =>
  `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 4}s;transform:scale(${.5 + Math.random()})"></i>`).join("");
$("#yr").textContent = new Date().getFullYear();
