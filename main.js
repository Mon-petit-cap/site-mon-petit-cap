const $ = (s) => document.querySelector(s);
const page = document.body.dataset.page;
const eur = (n) => Math.round(n).toLocaleString("fr-FR") + " €";
const total = (b) => b.reduce((s, x) => s + x[1], 0);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const local = (p) => p.fichier.includes("/");
const src = (p, w) => local(p) ? p.fichier :
  "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(p.fichier) + "?width=" + w;
const img = (id, w = 900) => { const p = SITE.photos[id];
  return `<img src="${src(p, w)}" alt="${esc(p.alt)}" loading="lazy">`; };
const credit = (id) => { const p = SITE.photos[id]; if (local(p)) return esc(p.auteur);
  return `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.fichier.replace(/ /g, "_"))}" target="_blank" rel="noopener">© ${esc(p.auteur)}, ${p.licence}</a>`; };

/* Photo indisponible : on la masque proprement */
document.addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.classList.add("ko"); }, true);

/* En-tête et pied de page communs */
const nav = [["index.html","Accueil","accueil"],["destinations.html","Destinations","destinations"],["offres.html","Offres flash","offres"],["prestations.html","Prestations","prestations"],["contact.html","Contact","contact"]];
const brand = `<a class="brand" href="index.html"><img src="symbole.png" alt=""><span>MON PETIT <b>CAP</b></span></a>`;
$("header").innerHTML = `<div class="wrap bar">${brand}<button class="burger" aria-expanded="false" aria-controls="menu">Menu</button>
<nav id="menu">${nav.map(([h,t,k]) => `<a href="${h}"${k===page?' aria-current="page"':""}>${t}</a>`).join("")}</nav></div>`;
$(".burger").onclick = (e) => { const o = $("#menu").classList.toggle("open"); e.target.setAttribute("aria-expanded", o); };
const c = SITE.contact;
const tel = (c.telephone || "").replace(/\s/g, "");
const social = [c.telephone && `<a href="tel:${tel}">${esc(c.telephone)}</a>`, c.whatsapp && `<a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`,
  c.instagram && `<a href="${c.instagram}" target="_blank" rel="noopener">Instagram</a>`,
  c.email && `<a href="mailto:${c.email}">E-mail</a>`].filter(Boolean).join("") || "Contact : bientôt";
$("footer").innerHTML = `<div class="wrap foot"><div>${brand}<p>Votre voyage commence par une idée.</p></div>
<div><h2>Le site</h2>${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
<div><h2>Me contacter</h2><p class="liens">${social}</p></div>
<p class="legal">Conseil et conception d'itinéraires. Mon Petit Cap ne vend ni billets ni séjours et n'encaisse aucune réservation. <a href="mentions.html">Mentions légales</a></p></div>`;

/* Cartes */
const card = (ci) => ci.departs ? cardGratuit(ci) : `<article class="card">${img(ci.photo)}<div><h3><a href="circuit.html?id=${ci.id}">${esc(ci.nom)}</a></h3><p class="quand">${ci.jours} jours, ${esc(ci.type)}</p>
<p>${esc(ci.resume)}</p><p class="price">Dès ${eur(total(ci.budget)/ci.voyageurs)} <small>par personne, estimation</small></p><p class="small">${credit(ci.photo)}</p></div></article>`;

/* Circuits gratuits avec ville de départ */
const badge = `<span class="tag">Circuit gratuit</span>`;
const fourchette = (a, b) => Math.round(a) === Math.round(b) ? eur(a) : `${Math.round(a).toLocaleString("fr-FR")} à ${eur(b)}`;
function estimation(ci, d, n, avecVoiture, repas = 0, extras = 0) {
  const extra = (avecVoiture ? ci.voiture || 0 : 0) / n + repas * (d.nuits + 1) + extras;
  return (d.heberg || ci.heberg).map((h) => d.vol + h / n + extra);
}
const prixDes = (ci) => Math.min(...ci.departs.map((d) => estimation(ci, d, 2, false)[0]));
function cardGratuit(ci) {
  return `<article class="card">${img(ci.photo)}<div>${badge}<h3><a href="circuit.html?id=${ci.id}">${esc(ci.nom)}</a></h3>
<p class="quand">${esc(ci.dates)}, ${esc(ci.duree)}</p><p>${esc(ci.resume)}</p><p class="price">Dès ${eur(prixDes(ci))} <small>par personne à deux, vol et logement</small></p><p class="small">${credit(ci.photo)}</p></div></article>`;
}
const jours = (liste) => `<ol class="days">${liste.map((d, i) => `<li${d.photo ? ' class="avec-photo"' : ""}><div><p class="kicker">Jour ${i + 1}, ${esc(d.trajet)}</p><h3>${esc(d.titre)}</h3><p>${esc(d.texte)}</p>
${d.culture ? `<aside><b>${esc(d.culture[0])}</b><br>${esc(d.culture[1])}</aside>` : ""}</div>${d.photo ? `<figure>${img(d.photo, 600)}<figcaption class="small">${credit(d.photo)}</figcaption></figure>` : ""}</li>`).join("")}</ol>`;

function ficheGratuite(ci) {
  $("main").innerHTML = `<div class="hero short">${img(ci.photo, 1920)}<div class="wrap">${badge}<h1>${esc(ci.nom)}</h1></div></div>
  <p class="wrap small">${credit(ci.photo)}</p>
  <div class="wrap"><p class="lead">${esc(ci.resume)}</p>
  <dl class="facts"><div><dt>Durée</dt><dd id="fduree">${esc(ci.duree)}</dd></div><div><dt>Dates</dt><dd id="fdates">${esc(ci.dates)}</dd></div><div><dt>Destination</dt><dd>${esc(ci.destination)}</dd></div><div><dt>Arrivée</dt><dd>${esc(ci.arrivee)}</dd></div></dl>
  <p class="small">La durée du séjour et le programme sont adaptés aux dates réelles du vol choisi. Les horaires d'arrivée et de départ restent à confirmer.</p>
  <div class="ancres"><a href="#budget">Budget</a><a href="#version">Jour par jour</a><a href="#conseils">Conseils</a></div>
  <h2>Comment voulez-vous voyager ?</h2><div class="tabs" role="group" aria-label="Version du circuit">
  <button type="button" data-v="avec">Circuit avec voiture<small>Complet et flexible</small></button><button type="button" data-v="sans">Circuit sans voiture<small>Simple et tranquille</small></button></div>
  <section class="box prix" id="budget"><h2>Votre budget</h2><div class="choix"><label>Ville de départ<select id="ville">${ci.departs.map((d, i) => `<option value="${i}">${esc(d.ville)} : vol ${eur(d.vol)}</option>`).join("")}</select></label>
  <label>Voyageurs<select id="nb">${[1,2,3,4,5,6].map((n) => `<option${n === 2 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
  <label>Mon budget repas, par personne et par jour (facultatif)<input id="repas" type="number" min="0" step="1" placeholder="ex. ${ci.repas} €"></label>
  <label>Activités et dépenses en plus, par personne pour le séjour (facultatif)<input id="extras" type="number" min="0" step="5" placeholder="montant en €"></label></div>
  <p class="small">Budget repas estimé : environ ${ci.repas} € par personne et par jour, selon vos habitudes. Estimation indicative à ajuster, ajoutée au total seulement si vous saisissez un montant.</p>
  <div id="tarif" aria-live="polite"></div></section>
  <div id="version"></div>
  <h2 id="conseils">Conseils pratiques</h2><div class="grid">${ci.conseils.map(([t, x]) => `<div class="box"><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join("")}</div>
  <p class="small">Horaires, tarifs et disponibilités changent : vérifiez-les avant de réserver. Informations relevées le ${esc(ci.releve)}.</p>
  <p class="actions"><button type="button" class="btn alt" id="pdf">Enregistrer ce guide en PDF</button><a class="btn" id="ask" href="contact.html">Demander un voyage personnalisé</a><a class="btn alt" href="prestations.html">Nos prestations</a></p></div>`;
  let v = "avec";
  const depart = () => ci.departs[$("#ville").value];
  const maj = () => {
    const d = depart(), n = +$("#nb").value, car = v === "avec";
    const repas = Math.max(0, +$("#repas").value || 0), extras = Math.max(0, +$("#extras").value || 0);
    const [a, b] = estimation(ci, d, n, car, repas, extras);
    const heb = d.heberg || ci.heberg;
    const jrs = d.nuits + 1;
    const ligne = (l, x) => `<li><span>${l}</span><b>${x}</b></li>`;
    $("#tarif").innerHTML = `<p class="total">${fourchette(a, b)} <small>par personne, estimation</small></p>
    <p class="small">Soit ${fourchette(a * n, b * n)} pour ${n} voyageur${n > 1 ? "s" : ""}.</p>
    <ul class="detail">${ligne("Départ", `${esc(d.ville)}, ${esc(d.compagnie)}`)}${ligne("Dates", esc(d.dates))}
    ${ligne("Vol aller-retour par personne", eur(d.vol))}
    ${ligne("Hébergement total (logement entier)", `${fourchette(...heb)}, soit ${fourchette(heb[0] / n, heb[1] / n)} chacun`)}
    ${car ? ligne("Location de voiture totale", `${eur(ci.voiture)}, soit ${eur(ci.voiture / n)} chacun`) : ligne("Transports sur place", "Budget transport à prévoir selon les déplacements choisis")}
    ${ligne("Repas", repas ? `Votre budget : ${eur(repas * jrs)} chacun (${jrs} jours)` : `Non inclus. Repère : environ ${eur(ci.repas * jrs)} chacun (${jrs} jours)`)}
    ${ligne("Activités et dépenses en plus", extras ? `${eur(extras)} chacun` : "Non incluses")}</ul>
    ${d.note ? `<p class="small"><b>${esc(d.note)}</b></p>` : ""}
    ${n > 4 ? `<p class="small"><b>À ${n}, vérifiez que le logement accueille tout le monde${car ? " et prévoyez une voiture plus grande" : ""} : le prix changera.</b></p>` : ""}
    <p class="small">Le prix du billet change selon la ville (${ci.departs.map((x) => `${esc(x.ville)} ${eur(x.vol)}`).join(", ")}). Le logement reste le même à dates identiques.${d.heberg ? " Ce départ a lieu à d'autres dates : son logement a son propre prix." : ""}</p>
    <p class="small">Estimation indicative, hors repas, dépenses personnelles, frais de bagages et assurances éventuels. Les tarifs peuvent évoluer selon les disponibilités.${repas || extras ? " Les montants que vous avez saisis sont ajoutés." : ""} ${car ? "Carburant et stationnement non compris." : ""} Prix à vérifier au moment de la réservation.</p>`;
    $("#ask").href = `contact.html?destination=${encodeURIComponent(`${ci.nom} (départ ${d.ville}, ${car ? "avec" : "sans"} voiture)`)}`;
  };
  const voir = (x) => {
    v = x; const p = ci[v], d = depart(), prog = (d.programmes && d.programmes[v]) || p.programme;
    document.querySelectorAll(".tabs button").forEach((t) => t.setAttribute("aria-pressed", t.dataset.v === v));
    $("#fduree").textContent = d.duree || ci.duree;
    $("#fdates").textContent = d.dates;
    $("#version").innerHTML = `<div class="two"><div><h2>Jour par jour, ${v} voiture</h2><p class="small">Départ de ${esc(d.ville)} : ${esc(d.dates)}.</p>${p.intro ? `<p>${esc(p.intro)}</p>` : ""}${jours(prog)}</div>
    <div><h2>Se déplacer</h2><p>${esc(v === "avec" ? ci.voitureInfo : p.transport)}</p>${p.points ? carte(p.points) : ""}</div></div>`;
    maj();
  };
  document.querySelectorAll(".tabs button").forEach((t) => (t.onclick = () => voir(t.dataset.v)));
  $("#ville").onchange = () => voir(v);
  ["#nb", "#repas", "#extras"].forEach((s) => ($(s).oninput = maj));
  $("#pdf").onclick = () => window.print();
  voir("avec");
}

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
  const mois = { janvier: 1, février: 2, mars: 3, avril: 4, mai: 5, juin: 6, juillet: 7, août: 8, septembre: 9, octobre: 10, novembre: 11, décembre: 12 };
  const quand = (ci) => { const [, j, nom, an] = ci.dates.match(/^(\d+).* (\S+) (\d{4})$/) || []; return an ? new Date(an, mois[nom] - 1, j).getTime() : Infinity; };
  const gratuits = SITE.circuits.filter((x) => x.departs).sort((x, y) => quand(x) - quand(y));
  $("#departs").innerHTML = gratuits.map((ci) => `<li><a href="circuit.html?id=${ci.id}">${img(ci.photo, 200)}
    <span class="lieu"><b>${esc(ci.destination.split(",")[0].replace("Cagliari et le sud de la ", ""))}</b><span>${esc(ci.dates)}</span></span>
    <span class="villes">Départ de ${ci.departs.map((d) => esc(d.ville)).join(", ")}</span>
    <span class="des">dès <b>${eur(prixDes(ci))}</b></span></a></li>`).join("");
  $("#cards").innerHTML = gratuits.map(card).join("");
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

if (page === "circuit") (() => {
  const id = new URLSearchParams(location.search).get("id");
  const ci = SITE.circuits.find((x) => x.id === id);
  if (!ci) $("main").innerHTML = `<div class="wrap"><h1>Circuit introuvable</h1><p><a class="btn" href="destinations.html">Voir les destinations</a></p></div>`;
  else {
    document.title = ci.nom + " | Mon Petit Cap";
    if (ci.departs) return ficheGratuite(ci);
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
})();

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
    const sujet = "Demande de voyage" + (f.Destination.value ? " : " + f.Destination.value : "");
    const corps = "Bonjour,\r\n\r\nVoici ma demande :\r\n\r\n" + message().replace(/\r?\n/g, "\r\n");
    const mailto = `mailto:${c.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}&su=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    info.innerHTML = `Votre messagerie devrait s'ouvrir : il reste à appuyer sur <b>Envoyer</b>.<br>
      <b>Rien ne s'ouvre ?</b> <a id="mailto" href="${esc(mailto)}">Réessayer</a> · <a href="${esc(gmail)}" target="_blank" rel="noopener">Écrire avec Gmail</a> ·
      ou copiez votre demande (bouton ci-dessus) et envoyez-la à <b>${esc(c.email)}</b>, ou utilisez WhatsApp.`;
    $("#mailto").click();
  };
  if (!c.whatsapp) $("[value=whatsapp]").hidden = true;
  if (!c.email && !c.formulaire) { $("[value=mail]").hidden = true; info.textContent = "L'adresse de contact n'est pas encore renseignée : vous pouvez copier votre demande."; }
}
