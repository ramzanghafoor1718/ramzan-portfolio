/* ===== EDIT ME: your real details ===== */
const CONFIG = {
  cv: "cv/Ramzan-Ghafoor-CV.pdf", /* replace this PDF file, or change the path */
  photo: "images/ramzan.jpg", /* replace with your own photo path or data */
  email: "ramzanghafoor2233@gmail.com", /* e.g. "you@example.com" */
  whatsapp: "923008932018", /* e.g. "923001234567" (country code, no +) */
  phone: "0300-8932018",
  location: "Karachi, Pakistan",
  github: "https://github.com/ramzanghafoor1718", /* e.g. "https://github.com/yourname" */
  linkedin: "https://linkedin.com/in/ramzan-ghafoor-b189863b3"
};
/* url / github: add real links per project to show Live Demo / GitHub buttons. status: Concept | In development | Completed */
const PROJECTS = [
  { t: "James Thew Culinary Platform", s: "In development", d: "A modern culinary and cooking website focused on premium presentation, food content and an engaging user experience.", g: ["ASP.NET Core MVC", "C#", "SQL Server"], c: "#e5242b", url: "", github: "" },
  { t: "Kharedo – E-Commerce Platform", s: "Concept", d: "An e-commerce platform designed for product management, shopping experiences, customer accounts and administration.", g: ["Laravel", "PHP", "MySQL"], c: "#1c1c1f", url: "", github: "" },
  { t: "Novera – E-Commerce Platform", s: "Concept", d: "An online shopping platform featuring product management, category management and essential business pages.", g: ["ASP.NET Core MVC", "C#", "SQL Server"], c: "#b3171d", url: "", github: "" },
  { t: "RGS STORE", s: "In development", d: "An e-commerce frontend and backend project with a clean white interface.", g: ["Angular", "ASP.NET Core"], c: "#3a3a40", url: "", github: "" },
  { t: "CinePlex", s: "Concept", d: "A cinema booking and management portal with customer-focused features and a 30% ticket discount for children aged 3–12.", g: ["PHP", "MySQL"], c: "#e5242b", url: "", github: "" },
  { t: "Client Hunter AI", s: "Concept", d: "A lead generation platform to help users discover businesses, websites, locations and publicly available contact information.", g: ["ASP.NET Core", "C#", "SQL Server"], c: "#1c1c1f", url: "", github: "" }];
const SC = { "Concept": "#f5b301", "In development": "#3b82f6", "Completed": "#1fbd5a" };
const SKILLS = { "Backend": ["C#", "ASP.NET Core MVC", "ASP.NET Core", "PHP", "Laravel", "REST APIs"], "Frontend": ["HTML5", "CSS3", "JavaScript", "Angular", "Responsive Design", "Bootstrap"], "Database": ["SQL Server", "MySQL", "Entity Framework Core"], "Tools": ["Visual Studio 2022", "VS Code", "Git & GitHub", "XAMPP", "npm"] };
const P = { code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>', cart: '<path d="M3 4h2l2.5 11h10L20 7H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>', db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', dash: '<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>', web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', stack: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5"/>', spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>', ang: '<path d="M12 3l8 3-1.5 12L12 21l-6.5-3L4 6zM9 15l3-8 3 8M10 13h4"/>' };
const SERV = [["web", "Custom website development", "Tailor-made sites that match your brand.", "Fast, unique, easy to grow"], ["stack", "Full stack web applications", "Complete apps from database to interface.", "One developer, one vision"], ["cart", "E-commerce websites", "Online stores with products, carts and accounts.", "Sell online with confidence"], ["code", "ASP.NET Core MVC development", "Secure, structured apps in C#.", "Reliable and maintainable"], ["code", "Laravel and PHP development", "Elegant PHP backends and APIs.", "Quick to build, easy to extend"], ["ang", "Angular frontend development", "Responsive single-page interfaces.", "Smooth, app-like experience"], ["db", "Database design and management", "Well-structured SQL Server and MySQL databases.", "Clean data, faster queries"], ["spark", "Website redesign and optimization", "Refresh outdated sites and boost speed.", "Modern look, better performance"], ["dash", "Admin dashboard development", "Panels to manage your products, orders and users.", "Control your business in one place"], ["web", "Business websites", "Professional sites that build trust.", "Stronger online presence"]];
const $ = s => document.querySelector(s);
$("#yr").textContent = new Date().getFullYear();
$("#skillgrid").innerHTML = Object.entries(SKILLS).map(([k, v]) => `<div class="skillcat rv"><h3>${k}</h3>${v.map(x => `<div class="tech"><i>${x.replace(/[^A-Za-z#]/g, "").slice(0, 2)}</i>${x}</div>`).join("")}</div>`).join("");
$("#svcgrid").innerHTML = SERV.map(s => `<div class="svc rv"><div class="ic"><svg viewBox="0 0 24 24">${P[s[0]]}</svg></div><h3>${s[1]}</h3><p>${s[2]}</p><small>${s[3]}</small></div>`).join("");
$("#pgrid").innerHTML = PROJECTS.map((p, i) => `<article class="proj rv"><div class="prev" style="background:linear-gradient(135deg,${p.c},${p.c}cc 55%,#e5242b)"><span class="badge" style="--c:${SC[p.s]}">${p.s}</span><div class="mock"><b></b><b></b><b></b></div></div><div class="pbody"><h3>${p.t}</h3><p>${p.d}</p><div class="tags">${p.g.map(g => `<span>${g}</span>`).join("")}</div><div class="pbtns"><button class="btn sm" type="button" data-i="${i}">View details</button>${p.url ? `<a class="btn sm red" href="${p.url}" target="_blank" rel="noopener">Live demo</a>` : ""}${p.github ? `<a class="btn sm ghost" href="${p.github}" target="_blank" rel="noopener">GitHub</a>` : ""}</div></div></article>`).join("");
const dlg = $("#dlg");
$("#pgrid").addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (!b) return; const p = PROJECTS[Number(b.dataset.i)]; if (!p) return; $("#dT").textContent = p.t; $("#dS").textContent = "Status: " + p.s; $("#dD").textContent = p.d; $("#dG").innerHTML = p.g.map(g => `<span>${g}</span>`).join(""); const dBtns = $("#dBtns"); dBtns.querySelectorAll("a").forEach(a => a.remove()); if (p.url) dBtns.insertAdjacentHTML("beforeend", `<a class="btn sm red" href="${p.url}" target="_blank" rel="noopener">Live demo</a>`); if (p.github) dBtns.insertAdjacentHTML("beforeend", `<a class="btn sm ghost" href="${p.github}" target="_blank" rel="noopener">GitHub</a>`); dlg.showModal() });
$("#dX").onclick = () => dlg.close(); dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close() });
/* config wiring */
$("#cvTop").href = $("#cvLink").href = CONFIG.cv;
if (CONFIG.photo) { const img = document.createElement("img"); img.src = CONFIG.photo; img.alt = "Ramzan Ghafoor"; img.onerror = () => img.remove(); const ph = $("#photo"); ph.innerHTML = ""; ph.appendChild(img) }
const L = [["Email", CONFIG.email ? "mailto:" + CONFIG.email : "", CONFIG.email || "add your email"], ["LinkedIn", CONFIG.linkedin, "ramzan-ghafoor"], ["GitHub", CONFIG.github, CONFIG.github ? "profile" : "add your link"], ["WhatsApp", CONFIG.whatsapp ? "https://wa.me/" + CONFIG.whatsapp : "", CONFIG.phone || (CONFIG.whatsapp ? "chat now" : "add your number")]];
$("#clinks").innerHTML = L.map(l => `<a href="${l[1] || "#contact"}" ${l[1] ? "" : 'data-unconfigured="1"'} ${l[1] && l[1].startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${l[0]}<span>${l[2]}</span></a>`).join("");
$("#clinks").addEventListener("click", e => { const a = e.target.closest("a[data-unconfigured]"); if (!a) return; e.preventDefault(); $("#note").textContent = `Add your ${a.firstChild.textContent.trim().toLowerCase()} in js/main.js (CONFIG) to enable this link.` });
$("#form").addEventListener("submit", e => {
  e.preventDefault(); const f = new FormData(e.target), n = $("#note");
  const name = String(f.get("name") || "").trim(), email = String(f.get("email") || "").trim(), subject = String(f.get("subject") || "").trim(), message = String(f.get("message") || "").trim();
  if (!name || !email || !message) { n.textContent = "Please fill in your name, email and message."; return }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { n.textContent = "Please enter a valid email address."; e.target.elements.email.focus(); return }
  if (!CONFIG.email) { n.textContent = "Almost there. Add your email in CONFIG so messages can reach you."; return }
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject || "Project enquiry")}&body=${encodeURIComponent(message + "\n\n" + name + " (" + email + ")")}`; n.textContent = "Opening your email app…"
});
/* nav */
const bg = $("#burger"), lk = $("#links"); bg.onclick = () => { const o = lk.classList.toggle("open"); bg.setAttribute("aria-expanded", o) };
lk.addEventListener("click", e => { if (e.target.tagName === "A") { lk.classList.remove("open"); bg.setAttribute("aria-expanded", false) } });
const secs = [...document.querySelectorAll("header[id],section[id]")];
/* reveal + active link */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add("show"); io.unobserve(x.target) } }), { threshold: .02 });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
  const so = new IntersectionObserver(en => en.forEach(x => { if (!x.isIntersecting) return; const id = "#" + x.target.id; if (id === "#home" || document.querySelector(`.links a[href="${id}"]`)) { document.querySelectorAll(".links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === id)) } }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(s => so.observe(s));
} else { document.querySelectorAll(".rv").forEach(el => el.classList.add("show")) }
