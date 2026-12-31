const $ = (s) => document.querySelector(s);
const page = document.body.dataset.page;
const eur = (n) => Math.round(n).toLocaleString("fr-FR") + " €";
const total = (b) => b.reduce((s, x) => s + x[1], 0);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const src = (p, w) => p.fichier.startsWith("assets/") ? p.fichier :
  "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(p.fichier) + "?width=" + w;
const img = (id, w = 900) => { const p = SITE.photos[id];
  return `<img src="${src(p, w)}" alt="${esc(p.alt)}" loading="lazy">`; };
const credit = (id) => { const p = SITE.photos[id]; if (p.fichier.startsWith("assets/")) return esc(p.auteur);
  return `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.fichier.replace(/ /g, "_"))}" target="_blank" rel="noopener">© ${esc(p.auteur)}, ${p.licence}</a>`; };

/* En-tête et pied de page communs */
const nav = [["index.html","Accueil","accueil"],["destinations.html","Destinations","destinations"],["offres.html","Offres flash","offres"],["prestations.html","Prestations","prestations"],["contact.html","Contact","contact"]];
const brand = `<a class="brand" href="index.html"><img src="assets/logo/symbole.png" alt=""><span>MON PETIT <b>CAP</b></span></a>`;
$("header").innerHTML = `<div class="wrap bar">${brand}<button class="burger" aria-expanded="false" aria-controls="menu">Menu</button>
<nav id="menu">${nav.map(([h,t,k]) => `<a href="${h}"${k===page?' aria-current="page"':""}>${t}</a>`).join("")}</nav></div>`;
$(".burger").onclick = (e) => { const o = $("#menu").classList.toggle("open"); e.target.setAttribute("aria-expanded", o); };
const c = SITE.contact;
const tel = (c.telephone || "").replace(/\s/g, "");
const social = [c.telephone && `<a href="tel:${tel}">${esc(c.telephone)}</a>`, c.whatsapp && `<a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`,
  c.instagram && `<a href="${c.instagram}" target="_blank" rel="noopener">Instagram</a>`,
  c.email && `<a href="mailto:${c.email}">E-mail</a>`].filter(Boolean).join(" · ") || "Contact : bientôt";
$("footer").innerHTML = `<div class="wrap foot">${brand}<p>Votre voyage commence par une idée.</p><p>${social}</p>
<p class="small">Conseil et conception d'itinéraires. Mon Petit Cap ne vend ni billets ni séjours et n'encaisse aucune réservation. <a href="mentions.html">Mentions légales</a></p></div>`;

/* Cartes */
const card = (ci) => `<article class="card">${img(ci.photo)}<div><p class="kicker">${ci.jours} jours · ${esc(ci.type)}</p><h3><a href="circuit.html?id=${ci.id}">${esc(ci.nom)}</a></h3>
<p>${esc(ci.resume)}</p><p class="price">Dès ${eur(total(ci.budget)/ci.voyageurs)} <small>par personne, estimation</small></p><p class="small">${credit(ci.photo)}</p></div></article>`;

/* Offres flash : les vraies offres non expirées, sinon les exemples */
const today = new Date().toLocaleDateString("sv-SE");
const live = SITE.offres.filter((o) => !o.exemple && o.prix && o.expire >= today);
const hasReal = SITE.offres.some((o) => !o.exemple);
const flash = (o) => `<article class="card flash">${img(o.photo)}<div><p class="tag">${o.exemple ? "Exemple, pas une offre réelle" : "Offre flash"}</p><h3>${esc(o.titre)}</h3>
<p>Départ de ${esc(o.depart)} · ${esc(o.dates)}<br>${esc(o.inclus)}</p>
<p class="price">${o.exemple ? "Prix affiché dès qu'un tarif est repéré" : `${eur(o.prix)} <small>par personne</small>`}</p>
${o.exemple ? "" : `<p class="small">Prix constaté le ${esc(o.observe)}, à confirmer avant réservation.</p><a class="btn" href="contact.html?destination=${encodeURIComponent("Offre flash : " + o.titre + " (" + o.dates + ")")}">Je suis intéressé</a>`}
<p class="small">${credit(o.photo)}</p></div></article>`;

if (page === "offres") {
  const list = live.length ? live : hasReal ? [] : SITE.offres;
  $("#offers").innerHTML = list.map(flash).join("");
  $("#none").hidden = live.length > 0;
}

if (page === "accueil") {
  $("#hero").insertAdjacentHTML("afterbegin", img("accueil", 1920));
  $("#credit").innerHTML = credit("accueil");
  $("#cards").innerHTML = SITE.circuits.slice(0, 3).map(card).join("");
}

if (page === "destinations") {
  $("#list").innerHTML = SITE.pays.map((p) => `<section><h2>${esc(p.nom)}</h2>${p.regions.map((r) => {
    const cs = SITE.circuits.filter((x) => x.region === r.id);
    return cs.length ? `<h3 id="${r.id}">${esc(r.nom)}</h3><p>${esc(r.texte || "")}</p><div class="grid">${cs.map(card).join("")}</div>` : "";
  }).join("")}<ul class="soon">${p.regions.filter((r) => !SITE.circuits.some((x) => x.region === r.id))
    .map((r) => `<li><a href="contact.html?destination=${encodeURIComponent(r.nom)}">${esc(r.nom)}<small>circuit en préparation, demander un sur-mesure</small></a></li>`).join("")}</ul></section>`).join("");
}

/* Carte schématique dessinée à partir des coordonnées (aucun service externe) */
function carte(points) {
  const coast = [[41.26,9.22],[41.12,9.57],[40.92,9.57],[40.75,9.73],[40.38,9.78],[40.15,9.70],[39.93,9.71],[39.45,9.64],[39.13,9.55],[39.19,9.17],[38.98,9.02],[38.87,8.85],[38.96,8.60],[39.15,8.40],[39.35,8.40],[39.70,8.55],[39.90,8.40],[40.30,8.47],[40.57,8.15],[40.95,8.19],[40.84,8.45],[40.92,8.72],[41.05,8.95]];
  const xy = (la, lo) => [((lo - 8) * 0.766 * 200 + 20).toFixed(0), ((41.35 - la) * 200 + 20).toFixed(0)];
  return `<svg viewBox="0 0 320 560" role="img" aria-label="Carte schématique : ${points.map((p) => p[0]).join(", ")}"><polygon class="land" points="${coast.map((p) => xy(...p)).join(" ")}"/>
  <polyline class="route" points="${points.map((p) => xy(p[1], p[2])).join(" ")}"/>${points.map((p, i) => { const [x, y] = xy(p[1], p[2]);
  return `<circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${+y + 4}">${i + 1}</text>`; }).join("")}</svg>
  <ol>${points.map((p) => `<li>${esc(p[0])}</li>`).join("")}</ol><p class="small">Schéma simplifié. <a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/${points.map((p) => p[1] + "," + p[2]).join("/")}">Ouvrir l'itinéraire dans Google Maps</a></p>`;
}

const lieux = (points) => `<ol>${points.map((p) => `<li>${esc(p[0])}</li>`).join("")}</ol><p><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/${points.map((p) => p[1] + "," + p[2]).join("/")}">Voir ces lieux dans Google Maps</a></p>`;

const budget = (b, n, j) => { const t = total(b), max = Math.max(...b.map((x) => x[1]));
  return `<div class="budget">${b.map(([l, v]) => `<div class="line"><span>${esc(l)}</span><b>${eur(v)}</b><i style="width:${(v / max) * 100}%"></i></div>`).join("")}
  <p class="price">${eur(t)} pour ${n} · ${eur(t / n)} par personne · ${eur(t / n / j)} par jour et par personne</p></div>`; };

if (page === "circuit") {
  const id = new URLSearchParams(location.search).get("id");
  const ci = SITE.circuits.find((x) => x.id === id);
  if (!ci) $("main").innerHTML = `<div class="wrap"><h1>Circuit introuvable</h1><p><a class="btn" href="destinations.html">Voir les destinations</a></p></div>`;
  else {
    document.title = ci.nom + " | Mon Petit Cap";
    const ask = `contact.html?destination=${encodeURIComponent(ci.nom)}`;
    $("main").innerHTML = `<div class="hero short">${img(ci.photo, 1920)}<div class="wrap"><h1>${esc(ci.nom)}</h1><p>${ci.jours} jours, ${ci.nuits} nuits · ${esc(ci.type)}</p></div></div>
    <p class="wrap small">${credit(ci.photo)}</p>
    <div class="wrap two"><div><p class="lead">${esc(ci.resume)}</p><h2>Jour par jour</h2><ol class="days">${ci.programme.map((d, i) => `<li><p class="kicker">Jour ${i + 1} · ${esc(d.trajet)}</p><h3>${esc(d.titre)}</h3><p>${esc(d.texte)}</p>
    ${d.culture ? `<aside><b>${esc(d.culture[0])}</b><br>${esc(d.culture[1])}</aside>` : ""}${d.photo ? `<figure>${img(d.photo)}<figcaption class="small">${credit(d.photo)}</figcaption></figure>` : ""}</li>`).join("")}</ol></div>
    <div><h2>La carte</h2>${ci.carte ? carte(ci.points) : lieux(ci.points)}<h2>Où dormir</h2><ul>${ci.hebergements.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></div></div>
    <div class="wrap"><h2>Budget indicatif</h2><p>Base : ${ci.voyageurs} voyageurs, ${esc(ci.periode)}. Estimation du ${ci.verifie}, ni devis ni offre. Les prix et disponibilités changent ; juillet et août coûtent nettement plus cher.</p>
    ${budget(ci.budget, ci.voyageurs, ci.jours)}
    ${ci.variante ? `<h3>Variante : ${esc(ci.variante.nom)}</h3><p>${esc(ci.variante.texte)}</p>${ci.variante.budget ? budget(ci.variante.budget, ci.voyageurs, ci.jours) : ""}` : ""}
    <p><a class="btn" href="${ask}">Demander une version personnalisée</a></p></div>`;
  }
}

if (page === "contact") {
  const f = $("#form"), info = $("#info");
  f.Destination.value = new URLSearchParams(location.search).get("destination") || "";
  const message = () => [...new FormData(f)].filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`).join("\n");
  f.onsubmit = async (e) => {
    e.preventDefault();
    const via = e.submitter.value;
    if (via === "copie") { try { await navigator.clipboard.writeText(message()); info.textContent = "Demande copiée. Collez-la dans votre message."; }
      catch { info.textContent = message(); } return; }
    if (via === "whatsapp") { window.open(`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(message())}`, "_blank", "noopener"); return; }
    if (c.formulaire) { info.textContent = "Envoi en cours…";
      try { const r = await fetch(c.formulaire, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
        if (!r.ok) throw 0; f.reset(); info.textContent = "Demande envoyée, merci !"; }
      catch { info.textContent = "L'envoi a échoué. Utilisez le bouton Copier."; } return; }
    location.href = `mailto:${c.email}?subject=${encodeURIComponent("Demande de voyage")}&body=${encodeURIComponent(message())}`;
    info.textContent = "Votre messagerie s'ouvre : il reste à appuyer sur Envoyer.";
  };
  if (!c.whatsapp) $("[value=whatsapp]").hidden = true;
  if (!c.email && !c.formulaire) { $("[value=mail]").hidden = true; info.textContent = "L'adresse de contact n'est pas encore renseignée : vous pouvez copier votre demande."; }
}
