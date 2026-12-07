/* Builds the page from config.js — you shouldn't need to edit this file. */
(function () {
  const S = window.SITE || {};
  const $ = (id) => document.getElementById(id);

  /* Theme colours */
  const root = document.documentElement.style;
  Object.entries(S.theme || {}).forEach(([k, v]) => {
    root.setProperty("--" + k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase()), v);
  });

  /* Fonts (Google Fonts) */
  const f = S.fonts || {};
  const families = [...new Set([f.heading, f.body].filter(Boolean))];
  if (families.length) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?" +
      families.map((n) => "family=" + encodeURIComponent(n) + ":wght@400;500;600;700").join("&") +
      "&display=swap";
    document.head.appendChild(link);
    if (f.heading) root.setProperty("--font-heading", `"${f.heading}", Georgia, serif`);
    if (f.body) root.setProperty("--font-body", `"${f.body}", system-ui, sans-serif`);
  }

  /* Profile */
  document.title = S.name ? `${S.name}${S.tagline ? " — " + S.tagline : ""}` : "Portfolio";
  $("name").textContent = S.name || "";
  $("tagline").textContent = S.tagline || "";
  $("headshot").src = S.headshot || "";
  $("headshot").alt = S.name ? `Photo of ${S.name}` : "Headshot";
  [].concat(S.bio || []).forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    $("bio").appendChild(p);
  });
  if (S.email) {
    $("email").href = "mailto:" + S.email;
    $("email").querySelector("span").textContent = S.email;
  } else $("email").remove();
  if (S.cv) {
    $("cv").href = S.cv;
    $("cv").querySelector("span").textContent = S.cvLabel || "Download CV";
  } else $("cv").remove();
  $("footer").textContent = `© ${new Date().getFullYear()} ${S.name || ""}`;

  /* Socials */
  (S.socials || []).forEach((s) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = s.url;
    a.setAttribute("aria-label", s.label);
    a.dataset.label = s.label;
    if (!/^mailto:/.test(s.url)) { a.target = "_blank"; a.rel = "noopener"; }
    const i = document.createElement("i");
    i.className = s.icon || "fa-solid fa-link";
    i.setAttribute("aria-hidden", "true");
    a.appendChild(i);
    li.appendChild(a);
    $("socials").appendChild(li);
  });

  /* Gallery */
  const items = S.gallery || [];
  $("gallery-title").textContent = S.galleryTitle || "Latest work";
  items.forEach((it, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "card";
    btn.setAttribute("aria-label", `Open ${it.title || "image"}`);
    const img = document.createElement("img");
    img.src = it.image; img.alt = it.title || ""; img.loading = "lazy";
    const cap = document.createElement("span");
    cap.className = "card-cap";
    const t = document.createElement("strong"); t.textContent = it.title || "";
    const y = document.createElement("span"); y.textContent = it.year || "";
    cap.append(t, y);
    btn.append(img, cap);
    btn.addEventListener("click", () => open(idx));
    li.appendChild(btn);
    $("gallery").appendChild(li);
  });

  /* Lightbox */
  const lb = $("lightbox");
  let cur = 0;
  function show(i) {
    cur = (i + items.length) % items.length;
    const it = items[cur];
    $("lb-img").src = it.image; $("lb-img").alt = it.title || "";
    $("lb-title").textContent = [it.title, it.year].filter(Boolean).join(", ");
    $("lb-desc").textContent = it.description || "";
    $("lb-link").hidden = !it.link;
    if (it.link) $("lb-link").href = it.link;
  }
  function open(i) { show(i); lb.showModal(); }
  lb.querySelector(".lb-close").onclick = () => lb.close();
  lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
  lb.querySelector(".lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  if (items.length < 2) lb.querySelectorAll(".lb-nav").forEach((b) => (b.hidden = true));
})();
