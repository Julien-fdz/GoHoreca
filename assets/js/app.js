/* Go!Horeca - logique de la maquette (données fictives, rien n'est enregistré) */
const BRAND = "Go!Horeca";
const WA_NUMBER = "32470123456"; // démo

/* ---------- i18n ---------- */
const I18N = {
  fr:{nav_app:"App mobile",app_t:"Les offres dans votre poche",app_p:"Installez l'app Go!Horeca : les nouveaux emplois et les extras du soir, en un coup d'œil.",app_cta:"Ouvrir l'app",nav_jobs:"Offres",nav_post:"Publier",nav_mine:"Mes annonces",nav_pricing:"Tarifs",cta_post:"Publier une offre",
    slogan:"Le job Horeca, en 30 secondes.",hero_a:"Quelle tenue vous va",hero_b:"?",
    hero_sub:"Ton job Horeca en 30 secondes. Go!",
    active:"offres actives",search_ph:"Métier ou n° d'annonce (ex. GH-1024)",all_be:"Toute la Belgique",search:"Rechercher",
    urgent_only:"Urgent",x72:"Urgent 24 h",statut:"Ton statut",commune:"Commune / code postal",contract:"Contrat",schedule:"Horaire",any:"Tous",reset:"Réinitialiser les filtres",
    results:"offres",result:"offre",latest:"La carte du jour",no_result:"Aucune offre ne correspond. Élargissez la zone ou retirez un filtre.",
    apply30:"Postuler en 30 s",apply:"Postuler",apply_wa:"Postuler via WhatsApp",back:"Retour aux offres",
    emp_t:"Vous cherchez du personnel ?",emp_p:"Votre annonce en ligne en 3 minutes, vue par des milliers de pros de l'Horeca.",
    f_legal:"Mentions légales",f_gdpr:"Vie privée (RGPD)",f_contact:"Contact",
    send:"Envoyer ma candidature",firstname:"Prénom",phone:"Téléphone",email:"Email (facultatif)",exp:"Expérience dans ce métier",
    avail:"Disponible",langs:"Langues parlées",cv:"CV (facultatif)",next:"Continuer",prev:"Retour",pay:"Payer",
    step1:"Poste & contrat",step2:"Établissement",step3:"Formule & paiement",preview:"Aperçu en direct",
    my_title:"Mes annonces",candidates:"candidatures",call:"Appeler",whatsapp:"WhatsApp",ask_itw:"Activer la Shortlist",
    pricing_t:"Des prix simples. Sans engagement.",faq:"Questions fréquentes",choose:"Choisir"},
  nl:{nav_app:"Mobiele app",app_t:"De vacatures op zak",app_p:"Installeer de Go!Horeca-app: nieuwe jobs en extra's van vanavond, in één oogopslag.",app_cta:"App openen",nav_jobs:"Vacatures",nav_post:"Plaatsen",nav_mine:"Mijn advertenties",nav_pricing:"Tarieven",cta_post:"Vacature plaatsen",
    slogan:"De horecajob, in 30 seconden.",hero_a:"Welke outfit past bij jou",hero_b:"?",
    hero_sub:"Jouw horecajob in 30 seconden. Go!",
    active:"actieve vacatures",search_ph:"Beroep of vacaturenr. (bv. GH-1024)",all_be:"Heel België",search:"Zoeken",
    urgent_only:"Dringend",x72:"Dringend 24 u",statut:"Jouw statuut",commune:"Gemeente / postcode",contract:"Contract",schedule:"Uurrooster",any:"Alle",reset:"Filters wissen",
    results:"vacatures",result:"vacature",latest:"Menu van de dag",no_result:"Geen vacatures gevonden. Vergroot de zone of verwijder een filter.",
    apply30:"Solliciteer in 30 s",apply:"Solliciteren",apply_wa:"Solliciteer via WhatsApp",back:"Terug naar vacatures",
    emp_t:"Op zoek naar personeel?",emp_p:"Je vacature online in 3 minuten, gezien door duizenden horecaprofessionals.",
    f_legal:"Juridische info",f_gdpr:"Privacy (GDPR)",f_contact:"Contact",
    send:"Sollicitatie versturen",firstname:"Voornaam",phone:"Telefoon",email:"E-mail (optioneel)",exp:"Ervaring in dit beroep",
    avail:"Beschikbaar",langs:"Talen",cv:"CV (optioneel)",next:"Verder",prev:"Terug",pay:"Betalen",
    step1:"Functie & contract",step2:"Zaak",step3:"Formule & betaling",preview:"Live voorbeeld",
    my_title:"Mijn advertenties",candidates:"sollicitaties",call:"Bellen",whatsapp:"WhatsApp",ask_itw:"Shortlist activeren",
    pricing_t:"Eenvoudige prijzen. Zonder verbintenis.",faq:"Veelgestelde vragen",choose:"Kiezen"}
};
let LANG = "fr";
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.fr[k] || k;

/* ---------- Data ---------- */
const PROV = {"Bruxelles":"Bruxelles-Capitale","Liège":"Liège","Namur":"Namur","Charleroi":"Hainaut","Mons":"Hainaut","Gand":"Flandre-Orientale",
  "Anvers":"Anvers","Knokke":"Flandre-Occidentale","Ostende":"Flandre-Occidentale","Bruges":"Flandre-Occidentale","Louvain-la-Neuve":"Brabant wallon",
  "Wavre":"Brabant wallon","Durbuy":"Luxembourg","Arlon":"Luxembourg","Louvain":"Brabant flamand","Hasselt":"Limbourg"};
const PROVINCES = ["Bruxelles-Capitale","Anvers","Brabant flamand","Brabant wallon","Flandre-Occidentale","Flandre-Orientale","Hainaut","Liège","Limbourg","Luxembourg","Namur"];
const CATS = {cuisine:"Cuisine",salle:"Salle",bar:"Bar",plonge:"Plonge",hotel:"Hôtel/Réception",management:"Management"};
const CONTRACTS = ["CDI","CDD","Flexi-job","Étudiant","Extra","Indépendant"];
const SCHEDULES = {coupe:"Coupé",continu:"Continu",soir:"Soir",weekend:"Week-end"};
const H = 3600e3, NOW = Date.now();

const jobs = [
 {id:1,plan:"essentiel",title:"Chef de partie",cat:"cuisine",company:"Brasserie Le Tram 92",city:"Bruxelles",contract:"CDI",schedule:"coupe",pay:"2 650 – 2 950 €",unit:"brut / mois",at:NOW-5*H,urgent:"soir",tips:true,mine:true,
  desc:"Brasserie de 90 couverts à Ixelles, cuisine belge de saison. Nous renforçons la brigade dès cette semaine.",tasks:["Tenir le poste chaud (garnitures, sauces)","Mise en place et respect HACCP","Épauler le sous-chef pendant le coup de feu"],profile:["2 ans d'expérience en brasserie","Français ou néerlandais","Disponible 5 jours sur 7, 2 dimanches par mois"]},
 {id:2,plan:"extra",title:"Serveur·euse extra",cat:"salle",company:"Zoute Beach Club",city:"Knokke",contract:"Extra",schedule:"weekend",pay:"16,50 €",unit:"brut / heure",at:NOW-9*H,urgent:"weekend",tips:true,housing:true,extra72:true,
  desc:"Terrasse sur la plage, 140 places. Renfort pour samedi et dimanche, avec possibilité de prolonger toute la saison.",tasks:["Service en terrasse","Prise de commande sur tablette","Encaissement"],profile:["Expérience en service","Néerlandais apprécié","Bonne résistance au rythme"]},
 {id:3,plan:"essentiel",maxApps:1,title:"Commis de cuisine",cat:"cuisine",company:"Le Comptoir de la Batte",city:"Liège",contract:"CDD",schedule:"continu",pay:"2 210 €",unit:"brut / mois",at:NOW-20*H,mine:true,
  desc:"Bistrot du marché de la Batte. CDD de 6 mois avec perspective de CDI.",tasks:["Préparations froides et desserts","Plonge batterie en fin de service","Réception des marchandises"],profile:["Débutant motivé accepté","Formation hôtelière appréciée"]},
 {id:4,plan:"essentiel",title:"Barman / Barmaid",cat:"bar",company:"De Ketel",city:"Gand",contract:"Flexi-job",schedule:"soir",pay:"14,80 €",unit:"net / heure",at:NOW-30*H,tips:true,
  desc:"Bar à cocktails près du Korenmarkt. 3 à 4 soirs par semaine en flexi-job.",tasks:["Cocktails classiques et signature","Gestion de la caisse","Ouverture et fermeture du bar"],profile:["1 an de bar minimum","Néerlandais et anglais"]},
 {id:5,plan:"essentiel",title:"Plongeur·euse",cat:"plonge",company:"Restaurant L'Écluse",city:"Namur",contract:"Étudiant",schedule:"soir",pay:"13,10 €",unit:"brut / heure",at:NOW-34*H,
  desc:"Restaurant gastronomique au bord de la Meuse. Jobiste du jeudi au samedi soir.",tasks:["Plonge vaisselle et batterie","Nettoyage de la cuisine en fin de service"],profile:["Statut étudiant","Ponctuel·le"]},
 {id:6,plan:"essentiel",title:"Réceptionniste de nuit",cat:"hotel",company:"Hotel Scheldezicht",city:"Anvers",contract:"CDI",schedule:"soir",pay:"2 480 €",unit:"brut / mois + primes de nuit",at:NOW-50*H,
  desc:"Hôtel 4 étoiles de 82 chambres sur les quais de l'Escaut.",tasks:["Check-in tardifs et check-out matinaux","Audit de nuit","Sécurité de l'établissement"],profile:["Néerlandais, anglais et français","Expérience Opera ou Mews appréciée"]},
 {id:7,plan:"boost",boost:true,title:"Chef de cuisine",cat:"management",company:"Auberge du Vieux Moulin",city:"Durbuy",contract:"CDI",schedule:"coupe",pay:"3 400 – 3 900 €",unit:"brut / mois",at:NOW-60*H,housing:true,
  desc:"Auberge de 50 couverts et 12 chambres. Cuisine de terroir ardennais, carte courte.",tasks:["Diriger une brigade de 4 personnes","Élaborer la carte et gérer le food cost","Commandes et relations producteurs"],profile:["5 ans d'expérience dont 2 comme chef","Logement de fonction possible"]},
 {id:8,plan:"essentiel",title:"Manager de salle",cat:"management",company:"Grand-Place 7",city:"Mons",contract:"CDI",schedule:"coupe",pay:"3 050 €",unit:"brut / mois",at:NOW-74*H,
  desc:"Restaurant-brasserie de 120 couverts sur la Grand-Place.",tasks:["Encadrer 8 serveurs","Planning et caisse","Accueil des groupes"],profile:["3 ans comme responsable de salle","Bilingue FR/NL apprécié"]},
 {id:9,plan:"essentiel",title:"Pizzaiolo",cat:"cuisine",company:"Pizzeria Sambre",city:"Charleroi",contract:"CDI",schedule:"soir",pay:"2 400 €",unit:"brut / mois",at:NOW-80*H,
  desc:"Pizzeria napolitaine avec four à bois. 5 soirs par semaine.",tasks:["Préparation des pâtons","Cuisson au four à bois"],profile:["Expérience au four à bois exigée"]},
 {id:10,plan:"essentiel",title:"Serveur·euse saison",cat:"salle",company:"Zeedijk Brasserie",city:"Ostende",contract:"CDD",schedule:"continu",pay:"15,20 €",unit:"brut / heure",at:NOW-96*H,housing:true,tips:true,
  desc:"Brasserie de digue de mer. Contrat d'avril à septembre.",tasks:["Service en salle et terrasse","Préparation des boissons"],profile:["Néerlandais exigé","Disponible les week-ends"]},
 {id:11,plan:"essentiel",title:"Barista",cat:"bar",company:"Café Grand-Rue",city:"Louvain-la-Neuve",contract:"Étudiant",schedule:"continu",pay:"12,90 €",unit:"brut / heure",at:NOW-110*H,
  desc:"Coffee-shop de spécialité au centre. Horaires adaptés aux cours.",tasks:["Espresso et latte art","Vente au comptoir"],profile:["Statut étudiant","Formation barista offerte"]},
 {id:12,plan:"essentiel",title:"Valet / Femme de chambre",cat:"hotel",company:"Hôtel Louise 210",city:"Bruxelles",contract:"CDI",schedule:"continu",pay:"2 150 €",unit:"brut / mois",at:NOW-130*H,
  desc:"Boutique-hôtel de 40 chambres avenue Louise. Horaire de jour, 38 h.",tasks:["Remise en état des chambres","Contrôle du minibar"],profile:["Expérience en hôtellerie appréciée"]},
 {id:13,plan:"boost",boost:true,title:"Sous-chef",cat:"cuisine",company:"Bistro Eilandje",city:"Anvers",contract:"CDI",schedule:"coupe",pay:"3 100 €",unit:"brut / mois",at:NOW-14*H,
  desc:"Bistro moderne de 60 couverts. Le chef cherche son bras droit.",tasks:["Remplacer le chef en son absence","Encadrer 3 commis"],profile:["3 ans en cuisine","Néerlandais courant"]},
 {id:14,plan:"extra",title:"Runner événement",cat:"salle",company:"Atomium Events Traiteur",city:"Bruxelles",contract:"Extra",sectors:["events","traiteur"],schedule:"soir",pay:"17 €",unit:"brut / heure",at:NOW-3*H,urgent:"soir",extra72:true,
  desc:"Réception de 400 personnes ce soir. 18 h – 1 h, repas offert.",tasks:["Débarrassage","Réassort des buffets"],profile:["Tenue noire","Aucune expérience exigée"]},
 {id:15,plan:"essentiel",title:"Chef traiteur indépendant·e",cat:"cuisine",company:"Saveurs & Réceptions",city:"Namur",contract:"Indépendant",sectors:["traiteur","events"],schedule:"weekend",pay:"350 €",unit:"par prestation",at:NOW-26*H,
  desc:"Traiteur pour mariages et réceptions d'entreprise. Nous cherchons des chefs indépendants pour nos événements du week-end.",tasks:["Préparer les buffets et les plats chauds sur place","Encadrer 2 commis pendant l'événement"],profile:["Statut d'indépendant (numéro BCE)","3 ans d'expérience en cuisine, idéalement en traiteur","Permis B apprécié"]}
];
/* Candidates already received (demo) */
const applications = [
 {jobId:1,name:"Youssef",phone:"+32 478 21 44 90",exp:"3–5 ans",avail:"Immédiate",langs:["FR","NL"],statut:"Salarié",commune:"1050 Ixelles",at:NOW-3*H},
 {jobId:1,name:"Lise",phone:"+32 491 55 02 17",exp:"1–2 ans",avail:"Dans 2 semaines",langs:["FR","EN"],statut:"Flexi-job",commune:"Schaerbeek",at:NOW-4*H},
 {jobId:3,name:"Nathan",phone:"+32 472 80 33 61",exp:"Débutant",avail:"Immédiate",langs:["FR"],statut:"Demandeur d'emploi",commune:"4020 Liège",at:NOW-10*H}
];
let nextId = 100;

/* ---------- Helpers ---------- */
const $ = (s,r=document)=>r.querySelector(s);
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
/* Logo de l'établissement : image si l'employeur en a ajouté une, sinon ses initiales. */
const avatar = (j,cls="avatar") => j.logo ? `<span class="${cls} avatar-img" aria-hidden="true"><img src="${esc(j.logo)}" alt=""></span>` : `<span class="${cls}" aria-hidden="true">${initials(j.company)}</span>`;
const initials = s => esc(String(s).split(/\s+/).filter(w=>/^[A-Za-zÀ-ÿ]/.test(w)).slice(0,2).map(w=>w[0]).join("").toUpperCase());
function ago(ts){const h=Math.floor((Date.now()-ts)/H); if(h<1) return LANG==="nl"?"Zonet":"À l'instant"; if(h<24) return (LANG==="nl"?"":"Il y a ")+h+" h"+(LANG==="nl"?" geleden":""); const d=Math.floor(h/24); return d===1?(LANG==="nl"?"Gisteren":"Hier"):(LANG==="nl"?d+" dagen geleden":"Il y a "+d+" j");}
const isNew = j => Date.now()-j.at < 24*H;
/* Urgence facultative : aucun choix = annonce normale. Recliquer sur le choix le retire. */
const URGENCES = [["soir","En soirée"],["semaine","En semaine"],["weekend","Les week-ends"],["saison","Saisonnier"],["depannage","Dépannage"],["asap","Dès que possible"]];
const URG_TXT = Object.fromEntries(URGENCES.map(([v,l])=>[v,l.toLowerCase()]));
const urgentLabel = (u,j) => (j&&j.shiftLabel)?"Urgent · "+j.shiftLabel:"Urgent · "+(URG_TXT[u]||"en soirée");
const X72 = 24*H; /* nom historique : l'Annonce Bronze dure désormais 24 h */
/* Durée selon la formule : Bronze 24 h, Silver 14 jours, Gold 30 jours. */
const SILVER_DAYS = 14;
const expiresAt = j => j.extra72 ? j.at+X72 : j.at+(j.days||(j.plan==="essentiel"?SILVER_DAYS:30))*24*H;
const isLive = j => Date.now() < expiresAt(j);
const liveJobs = () => jobs.filter(isLive);
const STATUTS = ["Salarié","Étudiant","Flexi-job","Extra","Demandeur d'emploi"];
const eur = n => n.toLocaleString("fr-BE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";
let toastTimer;
function toast(msg){const el=$("#toast");el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3200);}
const ICON = {
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  wa:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>',
  back:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>'
};
function badges(j,full){
  let b="";
  if(j.boost) b+=`<span class="tag b-boost">★ Gold</span>`;
  if(j.urgent) b+=`<span class="tag b-urgent">${esc(urgentLabel(j.urgent,j))}</span>`;
  if(isNew(j)) b+=`<span class="tag b-new">Nouveau</span>`;
  if(j.housing) b+=`<span class="tag b-house">Logement possible</span>`;
  if(j.tips) b+=`<span class="tag b-tips">Pourboires</span>`;
  if(j.perk) b+=`<span class="tag b-house">${esc(j.perk)}</span>`;
  return b;
}
/* Numéro d'annonce lisible (GH-1024) : donné par la base, ou 1000 + id pour les offres de démo. */
const numOf = j => j.num || (typeof j.id==="number" ? 1000+j.id : 0);
const ghOf = j => numOf(j) ? "GH-"+numOf(j) : "";
const readNum = q => { const m=String(q||"").trim().match(/^(?:gh|n°|no|#)?\s*-?\s*(\d{3,7})$/i); return m?+m[1]:null; };
const boosted = j => !!j.boost && Date.now()-j.at < BOOST_DAYS*24*H;
const sorted = () => liveJobs().sort((a,b)=>(boosted(b)?1:0)-(boosted(a)?1:0) || b.at-a.at);

/* ---------- State ---------- */
const F = {q:"",loc:"",chip:"",contract:"",schedule:"",urgent:false,x72:false};
const CHIPS = [["contract","CDD","CDD"],["contract","CDI","CDI"],["contract","Extra","Extra"],["contract","Flexi-job","Flexi-job"],["contract","Indépendant","Indépendant"],["contract","Étudiant","Étudiant"]];
/* Mascottes de l'accueil (« l'équipe des O ») : un métier regroupe une ou plusieurs catégories. */
const METIERS = {cuisine:["cuisine","plonge"],salle:["salle","bar"],service:["hotel","management","salle"]};
const MASCOTS = [["cuisine","Cuisine","o-toque",100,180],["salle","Salle","o-noeud",80,100],["service","Service","o-cloche",80,120]];
function matches(j){
  const nq=readNum(F.q); if(nq) return numOf(j)===nq;
  if(F.q){const q=norm(F.q).trim(); const hay=norm([j.title,j.company,CATS[j.cat],j.desc,j.city].join(" ")); if(!q.split(/\s+/).every(w=>hay.includes(w))) return false;}
  if(F.loc){ if(F.loc.startsWith("p:")){ if(PROV[j.city]!==F.loc.slice(2)) return false;} else if(j.city!==F.loc.slice(2)) return false; }
  if(F.chip){const [type,v]=F.chip.split(":");
    if(type==="contract" && j.contract!==v) return false;
    if(type==="sector" && !(j.sectors||[]).includes(v)) return false;
    if(type==="metier" && !(METIERS[v]||[]).includes(j.cat)) return false;}
  if(F.contract && j.contract!==F.contract) return false;
  if(F.schedule && j.schedule!==F.schedule) return false;
  if(F.urgent && !j.urgent) return false;
  if(F.x72 && !j.extra72) return false;
  return true;
}

/* ---------- Views ---------- */
/* Carte d'offre : le descriptif se déroule sur place (« Voir le descriptif »), comme dans l'app.
   preview = aperçu du formulaire : descriptif ouvert, sans liens. */
const CHEVRON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
function jobCard(j,preview){
  if(!preview && isFull(j)) return `<li><article class="job full" data-testid="job" aria-label="Offre complète">
    <div class="full-veil" aria-hidden="true"><div class="job-top">${avatar(j)}<div class="job-main"><h3>${esc(j.title)}</h3><p class="co">${esc(j.company)} · ${esc(j.city)}</p></div><div class="pay">${esc(j.pay)}</div></div><span class="apply-btn">${t("apply")}</span></div>
    <div class="full-msg"><span class="tag b-full">Complet</span><p>Cette offre a reçu toutes les candidatures prévues.</p></div>
    </article></li>`;
  const apply = preview ? `<span class="apply-btn">${t("apply")}</span>` : `<a class="apply-btn" href="#postuler-${j.id}">${t("apply")}</a>`;
  return `<li><article class="job${j.boost?" boost":""}" data-testid="job">
    <div class="job-top">${avatar(j)}
      <div class="job-main"><h3>${preview?esc(j.title):`<a class="job-title" href="#offre-${j.id}">${esc(j.title)}</a>`}</h3><p class="co">${esc(j.company)} · ${esc(j.city)}</p>
        <div class="meta"><span class="tag">${esc(j.contract)}</span><span class="tag">${SCHEDULES[j.schedule]}</span>${badges(j)}</div></div>
      <div class="pay">${esc(j.pay)}<small>${esc(j.unit.split(" ").slice(0,3).join(" "))}</small><small class="ago">${ago(j.at)}</small></div></div>
    ${apply}
    <details class="job-more"${preview?" open":""}><summary><span class="when-closed">Voir le descriptif</span><span class="when-open">Masquer le descriptif</span>${CHEVRON}</summary>
      <div class="job-desc prose">${descHtml(j.desc||"",j.tasks,j.profile)}${preview?"":`<p class="job-desc-foot"><span class="job-num">Annonce ${ghOf(j)}</span><a href="#offre-${j.id}">Voir l'annonce complète</a></p>`}</div></details>
    </article></li>`;
}
function locOptions(sel){
  const cities=Object.keys(PROV).sort((a,b)=>a.localeCompare(b,"fr"));
  return `<option value="">${t("all_be")}</option><optgroup label="Provinces">${PROVINCES.map(p=>`<option value="p:${esc(p)}"${sel==="p:"+p?" selected":""}>${esc(p)}</option>`).join("")}</optgroup>
  <optgroup label="Villes">${cities.map(c=>`<option value="c:${esc(c)}"${sel==="c:"+c?" selected":""}>${esc(c)}</option>`).join("")}</optgroup>`;
}
/* Photos d'accueil : une est tirée au hasard à chaque visite.
   Pour en ajouter une, déposer le fichier dans assets/img/ et ajouter son chemin ici. */
const HERO_PHOTOS = ["duo","service","equipe","serveuse","serveur","ecole"].map(n=>`assets/img/accueil-${n}.webp`);
/* Une photo tirée au hasard à chaque chargement de la page : elle ne change qu'en actualisant. */
const HERO_PHOTO = HERO_PHOTOS[Math.floor(Math.random()*HERO_PHOTOS.length)];
/* Portraits rapprochés (une seule personne) : cadrés tout en haut pour garder la tête entière. */
const HERO_FIT = /accueil-(serveuse|serveur)\.webp$/.test(HERO_PHOTO);
const HERO_ILLU = '<svg class="hero-illu" viewBox="0 0 460 470" aria-hidden="true"><circle cx="250" cy="250" r="200" fill="var(--surface-2)"/><g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M150 120c-10-18 10-30 0-48" opacity=".55"/><path d="M200 108c-10-18 10-30 0-48" opacity=".55"/><path d="M250 120c-10-18 10-30 0-48" opacity=".55"/><ellipse cx="200" cy="318" rx="150" ry="26" fill="var(--surface)"/><path d="M80 300a120 120 0 0 1 240 0z" fill="var(--accent-soft)"/><path d="M70 300h260"/><path d="M200 180v-14"/><circle cx="200" cy="160" r="8" fill="var(--surface)"/><path d="M118 262a86 86 0 0 1 36-52" opacity=".6"/><path d="M350 170h44l-5 46a17 17 0 0 1-34 0z" fill="var(--surface)"/><path d="M372 233v70"/><path d="M350 304h44"/></g><g fill="var(--sage)"><ellipse cx="96" cy="350" rx="16" ry="7" transform="rotate(-24 96 350)"/><ellipse cx="300" cy="358" rx="14" ry="6" transform="rotate(18 300 358)"/></g></svg>';
/* Petites icônes Horeca qui apparaissent à l'arrivée : toque, verre, tasse, couverts. */
const HERO_ICONS = ['<path d="M6 13.9A4 4 0 0 1 7.5 6.2a5 5 0 0 1 9 0A4 4 0 0 1 18 13.9V20H6z"/><path d="M6 17h12"/>','<path d="M8 3h8l-1 6a3 3 0 0 1-6 0z"/><path d="M12 12v8"/><path d="M8 21h8"/>','<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2"/><path d="M8 3v3"/><path d="M12 3v3"/>','<path d="M7 3v7"/><path d="M5 3v4a2 2 0 0 0 4 0V3"/><path d="M7 10v11"/><path d="M17 3c-2 2-2 6 0 8v10"/>'];
function heroVisual(live,urgentCount){
  const latest=[...live].sort((a,b)=>b.at-a.at)[0];
  return `<div class="hero-visual">
    <div class="hero-photo slide">${HERO_PHOTO?`<img src="${HERO_PHOTO}" alt="" width="800" height="800">`:HERO_ILLU}</div>
    ${latest?`<a class="hero-card" href="#offre-${latest.id}"><span class="tag b-new">Nouveau · ${esc(ago(latest.at).toLowerCase())}</span><b>${esc(latest.title)}</b><span>${esc(latest.company)} · ${esc(latest.city)}</span><span class="hero-pay">${esc(latest.pay)}</span></a>`:""}
    ${urgentCount?`<span class="hero-badge">${urgentCount} offre${urgentCount>1?"s":""} urgente${urgentCount>1?"s":""}</span>`:""}
  </div>`;
}
function viewHome(){
  const live=liveJobs(), urgentCount=live.filter(j=>j.urgent).length;
  return `<section class="hero">
    <div class="hero-slides${HERO_FIT?" fit":""}" aria-hidden="true"><img class="hero-main" src="${HERO_PHOTO}" alt="" width="1264" height="1264" fetchpriority="high"></div>
    <div class="wrap hero-inner">
      <div class="hero-text">
        <span class="live rise" aria-live="polite"><i aria-hidden="true"></i><span id="activeCount">${live.length}</span>&nbsp;${t("active")}</span>
        <h1 class="rise" style="animation-delay:.15s">${t("hero_a")} <em>${t("hero_b")}</em></h1>
        <p class="hero-sub rise" style="animation-delay:.3s">${t("hero_sub")}</p>
        <form class="search rise" style="animation-delay:.45s" role="search" id="searchForm">
          <div class="field-ico">${ICON.search}<label class="sr" for="q">Métier</label><input id="q" type="search" placeholder="${t("search_ph")}" value="${esc(F.q)}" autocomplete="off"></div>
          <div class="field-ico">${ICON.pin}<label class="sr" for="loc">Ville ou province</label><select id="loc">${locOptions(F.loc)}</select></div>
          <button class="btn btn-primary" type="submit">${t("search")}</button>
        </form>
      </div>
      <div class="mascots" role="group" aria-label="Choisir un métier">
        ${MASCOTS.map(([v,l,img,w,h])=>`<button type="button" class="mascot" data-chip="metier:${v}" aria-pressed="${F.chip==="metier:"+v}"><img src="assets/img/marque/${img}.png" alt="" width="${w}" height="${h}"><span>${l}</span></button>`).join("")}
      </div>
    </div>
  </section>
  <div class="wrap board">
    <section aria-labelledby="listTitle" style="display:grid;gap:14px;min-width:0">
      <div class="list-head"><h2 id="listTitle">${t("latest")}</h2><span id="resCount" aria-live="polite"></span></div>
      <div class="chips" role="group" aria-label="Type de contrat">
        <button type="button" class="chip urgent-chip" id="urgentChip" aria-pressed="${F.urgent}">${t("urgent_only")} (${urgentCount})</button>
        ${CHIPS.map(([ty,v,l])=>`<button type="button" class="chip" data-chip="${ty}:${v}" aria-pressed="${F.chip===ty+":"+v}">${l}</button>`).join("")}
      </div>
      <ul class="jobs" id="jobList"></ul>
      <div class="emp-banner"><h3>${t("emp_t")}</h3><p>${t("emp_p")} ${FREE?`<b>Publication gratuite ${FREE_LABEL}.</b>`:"Annonce Silver 59 € HTVA, Annonce Bronze (shift urgent, 24 h) 29 €."}</p><a class="btn" href="#publier">${t("cta_post")}</a></div>
      <div class="app-banner"><img src="assets/img/marque/icone.png" alt="" width="96" height="96"><div><h3>${t("app_t")}</h3><p>${t("app_p")}</p></div><a class="btn" href="app/">${t("app_cta")}</a></div>
    </section>
  </div>`;
}
function renderList(){
  const list=sorted().filter(matches);
  $("#jobList").innerHTML = list.length? list.map(j=>jobCard(j)).join("") : `<li class="empty"><p>${t("no_result")}</p><button class="btn btn-ghost" type="button" id="resetF2">${t("reset")}</button></li>`;
  const jl=$("#jobList"); if(jl && !jl.dataset.toggle){ jl.dataset.toggle="1";
    jl.addEventListener("click",e=>{ if(e.target.closest("a,summary,button,.job-desc")) return; const c=e.target.closest(".job"); if(!c) return; const d=c.querySelector(".job-more"); if(d) d.open=!d.open; }); }
  $("#resCount").textContent = list.length+" "+(list.length===1?t("result"):t("results"));
  const r2=$("#resetF2"); if(r2) r2.onclick=resetFilters;
}
function resetFilters(){Object.assign(F,{q:"",loc:"",chip:"",contract:"",schedule:"",urgent:false,x72:false}); render();}
function bindHome(){
  renderList();
  $("#q").addEventListener("input",e=>{F.q=e.target.value;renderList();});
  $("#loc").addEventListener("change",e=>{F.loc=e.target.value;renderList();});
  $("#searchForm").addEventListener("submit",e=>{e.preventDefault();$("#listTitle").scrollIntoView({behavior:"smooth",block:"start"});});
  document.querySelectorAll("[data-chip]").forEach(b=>b.addEventListener("click",()=>{
    F.chip = F.chip===b.dataset.chip ? "" : b.dataset.chip;
    document.querySelectorAll("[data-chip]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.chip===F.chip));
    renderList();}));
  $("#urgentChip").addEventListener("click",e=>{F.urgent=!F.urgent;e.currentTarget.setAttribute("aria-pressed",F.urgent);renderList();});
}
function waLink(j){return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Bonjour, je souhaite postuler pour "${j.title}" chez ${j.company} (${j.city}), vu sur ${BRAND}.`)}`;}

function viewDetail(j){
  if(j&&isLive(j)&&isFull(j)) return `<div class="wrap page"><div class="empty"><p>Cette offre est complète : elle a reçu toutes les candidatures prévues.</p><a class="btn btn-primary" href="#offres">${t("back")}</a></div></div>`;
  if(!j||!isLive(j)) return `<div class="wrap page"><div class="empty"><p>${j?"Cette offre a expiré.":"Cette offre n'existe plus."}</p><a class="btn btn-primary" href="#offres">${t("back")}</a></div></div>`;
  const ctas=`<a class="btn btn-primary btn-block" href="#postuler-${j.id}">${t("apply30")}</a>
    ${waOk(j)?`<a class="btn btn-wa btn-block" href="${waLink(j)}" target="_blank" rel="noopener">${ICON.wa} ${t("apply_wa")}</a>`:""}`;
  return `<div class="wrap page">
    <a class="back" href="#offres">${ICON.back} ${t("back")}</a>
    <div class="detail-grid">
      <article style="display:grid;gap:20px;min-width:0">
        <div class="detail-head">
          <span class="eyebrow">${CATS[j.cat]} · ${ago(j.at)} · Annonce ${ghOf(j)}</span>
          <h1>${esc(j.title)}</h1>
          <p class="dh-co" style="font-weight:700;color:var(--ink-2)">${j.logo?avatar(j,"avatar dh-logo"):""}${esc(j.company)} · ${esc(j.city)} <span style="font-weight:500;color:var(--muted)">(${esc(PROV[j.city]||"")})</span></p>
          <div class="meta" style="margin:0">${badges(j)}</div>
        </div>
        <dl class="facts">
          <div><dt>Contrat</dt><dd>${esc(j.contract)}</dd></div>
          <div><dt>Horaire</dt><dd>${SCHEDULES[j.schedule]}</dd></div>
          <div><dt>Salaire indicatif</dt><dd>${esc(j.pay)}</dd></div>
          <div><dt>Base</dt><dd style="font-weight:600;font-size:.9rem">${esc(j.unit)}</dd></div>
        </dl>
        <div class="prose">
          <p>${esc(j.desc)}</p>
          ${j.tasks&&j.tasks.length?`<h2>Vos missions</h2><ul>${j.tasks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
          ${j.profile&&j.profile.length?`<h2>Profil recherché</h2><ul>${j.profile.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
          <p style="font-size:.85rem;color:var(--muted)">Commission paritaire 302 (Horeca). Salaire indicatif communiqué par l'employeur.</p>
        </div>
      </article>
      <aside class="side-box desktop-only card">${ctas}<p style="font-size:.85rem;color:var(--muted);text-align:center">Sans compte · Gratuit pour les candidats</p></aside>
    </div>
    <div class="apply-bar"><a class="btn btn-primary" href="#postuler-${j.id}">${t("apply30")}</a>${waOk(j)?`<a class="btn btn-wa" href="${waLink(j)}" target="_blank" rel="noopener" aria-label="${t("apply_wa")}">${ICON.wa}</a>`:""}</div>
  </div>`;
}

function seg(name,opts,type="radio",checked){return `<div class="seg">${opts.map((o,i)=>`<input type="${type}" name="${name}" id="${name}-${i}" value="${esc(o)}"${(Array.isArray(checked)?checked.includes(o):checked===o)?" checked":""}><label for="${name}-${i}">${esc(o)}</label>`).join("")}</div>`;}
const drafts={};
function viewApply(j){
  if(!j) return viewDetail(null);
  if(isFull(j)) return `<div class="wrap page"><div class="empty"><p>Cette offre a reçu le nombre maximum de candidatures.</p><a class="btn btn-primary" href="#offres">${t("back")}</a></div></div>`;
  const d=drafts[j.id]||{exp:"1–2 ans",avail:"Immédiate",langs:["FR"]};
  return `<div class="wrap page" style="max-width:640px">
    <a class="back" href="#offre-${j.id}">${ICON.back} ${esc(j.title)}</a>
    <div style="display:grid;gap:6px"><span class="eyebrow">${esc(j.company)} · ${esc(j.city)}</span><h1 style="font-size:1.9rem">${t("apply30")}</h1><p style="color:var(--ink-2)">Pas de compte. L'employeur vous rappelle directement.</p></div>
    <form id="applyForm" class="card" novalidate>
      <div class="row2">
        <div class="fld" id="f-name"><label for="a-name">${t("firstname")} *</label><input id="a-name" type="text" autocomplete="given-name" required value="${esc(d.name||"")}"></div>
        <div class="fld" id="f-phone"><label for="a-phone">${t("phone")} *</label><input id="a-phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+32 4.. .. .. .." required value="${esc(d.phone||"")}"></div>
      </div>
      <fieldset class="fld" id="f-statut"><legend>${t("statut")} *</legend>${seg("statut",STATUTS,"radio",d.statut)}</fieldset>
      <div class="fld" id="f-commune" style="max-width:280px"><label for="a-commune">${t("commune")} *</label><input id="a-commune" type="text" autocomplete="address-level2" maxlength="40" placeholder="Ex. 1050 ou Ixelles" value="${esc(d.commune||"")}"></div>
      <div class="fld" id="f-email"><label for="a-email">${t("email")}</label><input id="a-email" type="email" autocomplete="email" value="${esc(d.email||"")}"></div>
      <fieldset class="fld"><legend>${t("exp")}</legend>${seg("exp",["Débutant","1–2 ans","3–5 ans","5 ans +"],"radio",d.exp)}</fieldset>
      <fieldset class="fld"><legend>${t("avail")}</legend>${seg("avail",["Immédiate","Ce week-end","Dans 2 semaines","Extra / flexi"],"radio",d.avail)}</fieldset>
      <fieldset class="fld"><legend>${t("langs")}</legend>${seg("langs",["FR","NL","EN"],"checkbox",d.langs)}</fieldset>
      <div class="fld" id="f-cv"><label for="a-cv">${t("cv")}</label><div class="file"><input id="a-cv" type="file" accept=".pdf,.doc,.docx,image/*"></div><span class="hint">PDF, Word ou photo de votre CV. 5 Mo max.</span></div>
      <div class="fld" id="f-gdpr"><label class="check"><input type="checkbox" id="a-gdpr"${d.gdpr?" checked":""}> <span>J'accepte que ${BRAND} transmette ma candidature à cet employeur et conserve mes données 6 mois (RGPD). *</span></label></div>
      <div class="fld" id="f-send"></div>
      <button class="btn btn-primary btn-block" type="submit">${t("send")}</button>
      ${waOk(j)?`<div class="or">ou</div>
      <a class="btn btn-wa btn-block" href="${waLink(j)}" target="_blank" rel="noopener">${ICON.wa} ${t("apply_wa")}</a>`:""}
    </form>
  </div>`;
}
function setErr(id,msg){const f=$("#"+id); if(!f) return; f.classList.toggle("err",!!msg); const old=f.querySelector(".errmsg"); if(old) old.remove(); if(msg) f.insertAdjacentHTML("beforeend",`<span class="errmsg" role="alert">${esc(msg)}</span>`);}
function bindApply(j){
  if(!j || !$("#applyForm")) return; /* offre complète : pas de formulaire */
  $("#a-phone").addEventListener("input",e=>limitPhone(e.target));
  $("#applyForm").addEventListener("input",e=>{const fd=new FormData(e.currentTarget);
    drafts[j.id]={statut:fd.get("statut"),commune:$("#a-commune").value,name:$("#a-name").value,phone:$("#a-phone").value,email:$("#a-email").value,exp:fd.get("exp"),avail:fd.get("avail"),langs:fd.getAll("langs"),gdpr:$("#a-gdpr").checked};});
  $("#applyForm").addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("#a-name").value.trim(), phone=$("#a-phone").value.trim(), gdpr=$("#a-gdpr").checked;
    setErr("f-name",name?"":"Indiquez votre prénom.");
    const email=$("#a-email").value.trim(), cv=$("#a-cv").files[0], cvOk=!cv||cv.size<=5*1024*1024;
    setErr("f-phone",phoneOk(phone)?"":"Indiquez un numéro valide (9 à 13 chiffres), par ex. +32 470 12 34 56.");
    setErr("f-email",emailOk(email)?"":"Adresse email invalide, ou laissez le champ vide.");
    setErr("f-cv",cvOk?"":"Fichier trop lourd : 5 Mo maximum.");
    const fd=new FormData(e.target), statut=fd.get("statut"), commune=$("#a-commune").value.trim();
    setErr("f-statut",statut?"":"Choisissez votre statut.");
    setErr("f-commune",commune.length>=2?"":"Indiquez votre commune ou code postal.");
    setErr("f-gdpr",gdpr?"":"Cochez la case pour que l'employeur puisse recevoir votre candidature.");
    if(!name||!gdpr||!phoneOk(phone)||!emailOk(email)||!cvOk||!statut||commune.length<2){ const first=document.querySelector(".fld.err input"); if(first) first.focus(); return; }
    const done=()=>{delete drafts[j.id];
    applications.push({jobId:j.id,name,phone,email,statut,commune,exp:fd.get("exp"),avail:fd.get("avail"),langs:fd.getAll("langs"),cv:cv?cv.name:"",at:Date.now(),fresh:true});
    $("#app").innerHTML=`<div class="wrap page" style="max-width:640px"><div class="card done" data-testid="apply-done">
      <span class="ok">${ICON.check}</span><h1>Candidature envoyée</h1>
      <p><b>${esc(j.company)}</b> a reçu votre profil pour <b>${esc(j.title)}</b>. Gardez votre téléphone à portée : les employeurs Horeca rappellent souvent dans la journée.</p>
      <div class="actions" id="doneActions" style="pointer-events:none"><a class="btn btn-primary" href="#offres">Voir d'autres offres</a><a class="btn btn-ghost" href="#employeur">Vue employeur (démo)</a></div></div></div>`;
    window.scrollTo(0,0);
    setTimeout(()=>{const da=$("#doneActions"); if(da) da.style.pointerEvents="";},600); /* évite qu'un double-tap sur Envoyer ouvre un lien de l'écran de confirmation */
    };
    if(!j.db) return done(); /* offres de démonstration : rien n'est envoyé */
    const btn=e.target.querySelector('button[type="submit"]'), label=btn?btn.textContent:"";
    if(btn){btn.disabled=true;btn.textContent="Envoi en cours…";}
    setErr("f-send","");
    HC_DB.postuler({offre_id:j.id,prenom:name,telephone:phone,email:email||null,statut,commune,experience:fd.get("exp")||null,disponibilite:fd.get("avail")||null,langues:fd.getAll("langs")},cv)
      .then(done)
      .catch(err=>{ if(btn){btn.disabled=false;btn.textContent=label;}
        const full=err&&err.detail&&/maximum/.test(err.detail);
        setErr("f-send",full?"Cette offre a reçu le nombre maximum de candidatures.":"L'envoi n'a pas abouti. Vérifiez votre connexion puis réessayez.");
        const f=$("#f-send"); if(f) f.scrollIntoView({block:"center"}); });
  });
}

/* ---------- Publish ---------- */
const PLANS = {extra:{name:"Bronze",tag:"urgence",price:29,desc:"24 h en ligne pour un shift urgent. Badge Urgent, les candidats vous contactent directement par WhatsApp."},
  essentiel:{name:"Silver",price:59,desc:"14 jours en ligne, idéale pour un saisonnier, un étudiant, un CDD. Candidatures par e-mail, offre partagée sur les réseaux. Garantie Go!Horeca."},
  boost:{name:"Gold",price:99,desc:"30 jours en ligne dont 7 jours en tête du site, idéale pour recruter un CDI. Badge Gold et encadré doré, offre partagée sur les réseaux. Garantie Go!Horeca."}};
const SILVER_MAX = 20;
/* Limite de candidatures : Bronze illimitée (24 h), Silver 20 maximum (réglable plus bas), Gold illimitée (réglable). 0 = illimitée. */
const MAX_CHOICES = {essentiel:[5,10,15,20], boost:[5,10,20,50,0]};
const maxOf = j => j.extra72 || j.plan==="extra" ? 0 : (j.maxApps!=null ? j.maxApps : (j.plan==="essentiel"?SILVER_MAX:0));
const countOf = j => (j.appsCount||0) + applications.filter(a=>a.jobId===j.id).length;
const isFull = j => { const m=maxOf(j); return m>0 && countOf(j)>=m; };
const maxLabel = n => n ? `${n} candidatures maximum` : "Candidatures illimitées";
/* WhatsApp réservé à l'Annonce Bronze (urgence). */
const waOk = j => j.plan==="extra";
const planTitle = p => p.name + (p.tag ? ` <small class="plan-tag">${p.tag}</small>` : "");
const ITW = 290;
const ITW_TXT = `Le recruteur ${BRAND} interviewe vos candidats et vous présente les 3 meilleurs en 7 jours`;
const GUARANTEE = `Garantie ${BRAND} : aucune candidature pendant la durée de votre annonce ? Elle est prolongée gratuitement de 10 jours.`;
const REG_NOTE = "Service de recrutement-sélection proposé conformément à l'enregistrement régional (Bruxelles, Wallonie, Flandre).";
const LAUNCH_CODE = "FONDATEUR50";
const FREE_LABEL = "";
/* Décision du 28/12/2026 : pas de lancement gratuit, ni d'annonce offerte. */
const FREE = false;
/* Option Shortlist désactivée tant que l'enregistrement d'agence de recrutement n'est pas vérifié. */
const SHORTLIST = false;
const BOOST_DAYS = 7;
const pub = {logo:"",step:1,title:"",cat:"cuisine",contract:"CDI",schedule:"coupe",pay:"",payMode:"fixe",payMin:"",payMax:"",unit:"brut / mois",city:"Bruxelles",cityChoice:"Bruxelles",cityOther:"",cityProv:"",urgent:"",desc:"",company:"",contact:"",phone:"",email:"",housing:false,tips:false,perk:"",tasks:["","",""],profile:["",""],plan:"essentiel",interview:false,method:"bancontact",paying:false,done:null,code:"",shiftDate:"",shiftTime:""};
const codeOk = () => FREE;
function pubTotal(){const base=PLANS[pub.plan].price, disc=codeOk()?base:0, itw=(!FREE&&pub.interview)?ITW:0;
  const ht=base-disc+itw; const tva=Math.round(ht*21)/100; return {base,disc,itw,ht,tva,ttc:Math.round((ht+tva)*100)/100};}
function payLabel(){const tt=pubTotal().ttc; return tt>0?`${t("pay")} ${eur(tt)}`:(LANG==="nl"?"Gratis publiceren":"Publier gratuitement");}
function totalsHtml(){const tot=pubTotal(); return `<div><span>${esc(PLANS[pub.plan].name)}</span><span>${eur(tot.base)}</span></div>${tot.disc?`<div style="color:var(--sage);font-weight:700"><span>${FREE?"Lancement gratuit":"Code "+LAUNCH_CODE}</span><span>−${eur(tot.disc)}</span></div>`:""}${tot.itw?`<div><span>Option Shortlist</span><span>${eur(tot.itw)}</span></div>`:""}<div><span>Sous-total HTVA</span><span>${eur(tot.ht)}</span></div><div><span>TVA 21 %</span><span>${eur(tot.tva)}</span></div><div class="grand"><span>Total TVAC</span><span>${eur(tot.ttc)}</span></div>`;}
const phoneOk = v => {const d=String(v).replace(/\D/g,""); return /^\+?[0-9 ().\/-]+$/.test(String(v).trim()) && d.length>=9 && d.length<=13;};
/* Téléphone belge : 13 chiffres maximum (ex. 0032 470 12 34 56). Bloque la saisie au-delà. */
function limitPhone(el){ let n=0, out=""; for(const c of el.value){ if(/[0-9]/.test(c)){ if(n>=13) continue; n++; out+=c; } else if(/[ +().\/-]/.test(c)) out+=c; } if(out!==el.value) el.value=out; }
const emailOk = v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const todayISO = () => {const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10);};
function shiftLabel(){ if(!pub.shiftDate) return ""; const d=new Date(pub.shiftDate+"T12:00:00");
  return d.toLocaleDateString("fr-BE",{weekday:"short",day:"2-digit",month:"2-digit"})+(pub.shiftTime.trim()?", "+pub.shiftTime.trim():""); }
const PAY_UNITS = ["brut / heure","net / heure","brut / mois","net / mois","par prestation"];
const payNum = v => { const t=String(v||"").replace(/[\s\u202f€]/g,"").replace(",","."); return /^\d+(\.\d{1,2})?$/.test(t) ? parseFloat(t) : NaN; };
const payFmt = n => (n>=100 && n%1===0) ? n.toLocaleString("fr-BE") : n.toLocaleString("fr-BE",{minimumFractionDigits:2,maximumFractionDigits:2});
function payCheck(){ /* renvoie {pay, err} à partir des champs du formulaire */
  const a=pub.payMin.trim(), b=pub.payMax.trim(), range=pub.payMode==="fourchette";
  if(!a && (!range || !b)) return {pay:"",err:""};
  const x=payNum(a), y=payNum(b);
  if(!a || !(x>0)) return {pay:"",err:range?"Indiquez le montant minimum (ex. 2 400).":"Indiquez un montant valide (ex. 2 600 ou 15,50)."};
  if(!range) return {pay:payFmt(x)+" €",err:""};
  if(!b || !(y>0)) return {pay:payFmt(x)+" €",err:"Indiquez le montant maximum (ex. 2 900)."};
  if(y<=x) return {pay:payFmt(x)+" €",err:"Le montant maximum doit être plus élevé que le minimum."};
  return {pay:payFmt(x)+" – "+payFmt(y)+" €",err:""};
}
const CITY_OTHER = "__autre";
const cityName = v => { const t=String(v||"").trim().replace(/\s+/g," "); return t ? t.charAt(0).toUpperCase()+t.slice(1) : ""; };
function syncCity(){ pub.city = pub.cityChoice===CITY_OTHER ? (cityName(pub.cityOther)||"Votre ville") : pub.cityChoice; }
function maxOptions(){ const ch=MAX_CHOICES[pub.plan]||[]; if(!ch.includes(pub.maxApps)) pub.maxApps=pub.plan==="essentiel"?SILVER_MAX:0;
  return ch.map(n=>`<option value="${n}"${pub.maxApps===n?" selected":""}>${maxLabel(n)}</option>`).join(""); }
function previewJob(){const x=pub.plan==="extra";
  return {id:0,logo:pub.logo,title:pub.title||"Intitulé du poste",company:pub.company||"Votre établissement",city:pub.city,contract:pub.contract,schedule:pub.schedule,
  pay:pub.pay||"Salaire",unit:pub.unit,at:Date.now(),desc:pub.desc,tasks:pub.tasks,profile:pub.profile,urgent:x?(pub.urgent||"soir"):pub.urgent,shiftLabel:x?shiftLabel():"",extra72:x,housing:pub.housing,tips:pub.tips,perk:pub.perk.trim(),boost:pub.plan==="boost"};}
/* Descriptif structuré : à propos + listes à points (missions, profil). */
const MAX_POINTS = 8;
const points = a => (a||[]).map(x=>x.trim()).filter(Boolean);
function pointsHtml(k,ph){ return pub[k].map((v,i)=>`<div class="point"><span class="dot" aria-hidden="true">•</span><input type="text" data-list="${k}" data-i="${i}" maxlength="90" value="${esc(v)}" placeholder="${i===0?esc(ph):""}" aria-label="${k==="tasks"?"Mission":"Profil"} ${i+1}"><button type="button" class="point-del" data-del="${k}:${i}" aria-label="Retirer ce point">×</button></div>`).join("")
  + (pub[k].length<MAX_POINTS?`<button type="button" class="point-add" data-add="${k}">+ Ajouter un point</button>`:""); }
function bulletsFld(k,label,ph){ return `<fieldset class="fld"><legend>${label} <small class="opt">(un point par ligne)</small></legend><div class="points" id="pts-${k}">${pointsHtml(k,ph)}</div></fieldset>`; }
const PTS_PH = {tasks:"Ex. Encadrer 8 serveurs", profile:"Ex. 3 ans comme responsable de salle"};
function redrawPoints(k,focusI){ const box=$("#pts-"+k); if(!box) return; box.innerHTML=pointsHtml(k,PTS_PH[k]);
  if(focusI!=null){ const inp=box.querySelector(`[data-i="${focusI}"]`); if(inp) inp.focus(); } }
function addPoint(k,at){ if(pub[k].length>=MAX_POINTS) return; const i=at==null?pub[k].length:at; pub[k].splice(i,0,""); redrawPoints(k,i); updatePreview(); }
function descHtml(about,tasks,profile){ const t=points(tasks), p=points(profile);
  if(!about.trim() && !t.length && !p.length) return `<p class="muted-note">Le descriptif de votre annonce apparaîtra ici.</p>`;
  return (about.trim()?`<p>${esc(about.trim())}</p>`:"")
    + (t.length?`<h2>Vos missions</h2><ul>${t.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"")
    + (p.length?`<h2>Profil recherché</h2><ul>${p.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""); }
/* Réduit le logo à 192 px (carré, centré, fond blanc) pour l'afficher vite et le stocker léger. */
function resizeLogo(file){ return new Promise((ok,ko)=>{ const r=new FileReader(); r.onerror=ko; r.onload=()=>{ const im=new Image(); im.onerror=ko; im.onload=()=>{
  const S=192, c=document.createElement("canvas"); c.width=c.height=S; const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,S,S);
  const k=Math.min(S/im.width,S/im.height), w=im.width*k, h=im.height*k; x.drawImage(im,(S-w)/2,(S-h)/2,w,h);
  ok(c.toDataURL("image/jpeg",.85)); }; im.src=r.result; }; r.readAsDataURL(file); }); }
function refreshLogo(){ const p=$("#logoPrev"); if(p) p.innerHTML=avatar({logo:pub.logo,company:pub.company||"?"});
  const d=$("#logoDel"); if(d) d.hidden=!pub.logo; const l=document.querySelector('label[for="p-logo"]'); if(l) l.textContent=pub.logo?"Changer le logo":"Ajouter un logo"; }
function viewPublish(){
  if(pub.done){const j=pub.done; return `<div class="wrap page" style="max-width:640px"><div class="card done" data-testid="pub-done">
    <span class="ok">${ICON.check}</span><h1>Votre annonce est en ligne</h1>
    <p class="pub-num">Numéro d'annonce : <b>${ghOf(j)}</b><span>Gardez-le pour le suivi ou si vous nous contactez.</span></p>
    <p>${j.free?`${FREE?"Annonce publiée gratuitement pendant le lancement":"Annonce offerte avec le code "+LAUNCH_CODE}${j.interview?" (Shortlist payée)":""}`:"Paiement accepté (démo)"}. <b>${esc(j.title)}</b> ${j.boost?`est en ligne pour 30 jours, en tête du site pendant ${BOOST_DAYS} jours, avec le badge Gold et son encadré doré.`:j.extra72?`est en ligne pour 24 h avec le badge Urgent.`:`apparaît maintenant en haut des dernières offres, pour ${j.plan==="essentiel"?SILVER_DAYS:30} jours.`} Les candidatures arrivent dans « Mes annonces ».${pub.lastItw?` Shortlist : ${ITW_TXT.charAt(0).toLowerCase()+ITW_TXT.slice(1)}.`:""}</p>
    <div class="actions"><a class="btn btn-primary" href="#offres">Voir dans la liste</a><a class="btn btn-ghost" href="#employeur">${t("my_title")}</a><button class="btn btn-ghost" type="button" id="pubAgain">Publier une autre offre</button></div></div></div>`;}
  const s=pub.step, pct=Math.round(s/3*100);
  let body="";
  if(s===1) body=`
    <div class="fld" id="f-title"><label for="p-title">Intitulé du poste *</label><input id="p-title" type="text" data-k="title" value="${esc(pub.title)}" placeholder="Ex. Chef de partie, Serveur·euse, Barista"></div>
    <div class="row2">
      <div class="fld"><label for="p-cat">Catégorie</label><select id="p-cat" data-k="cat">${Object.entries(CATS).map(([k,v])=>`<option value="${k}"${pub.cat===k?" selected":""}>${v}</option>`).join("")}</select></div>
      <div class="fld"><label for="p-city">Ville *</label><select id="p-city" data-k="cityChoice">${Object.keys(PROV).sort((a,b)=>a.localeCompare(b,"fr")).map(c=>`<option${pub.cityChoice===c?" selected":""}>${c}</option>`).join("")}<option value="${CITY_OTHER}"${pub.cityChoice===CITY_OTHER?" selected":""}>Autre ville…</option></select></div>
    </div>
    <div class="row2" id="cityOtherRow"${pub.cityChoice===CITY_OTHER?"":" hidden"}>
      <div class="fld" id="f-city-other"><label for="p-city-other">Nom de la ville *</label><input id="p-city-other" type="text" data-k="cityOther" maxlength="40" autocomplete="address-level2" value="${esc(pub.cityOther)}" placeholder="Ex. Tournai, Verviers, Dinant"></div>
      <div class="fld" id="f-city-prov"><label for="p-city-prov">Province *</label><select id="p-city-prov" data-k="cityProv"><option value="">Choisir la province</option>${PROVINCES.map(v=>`<option${pub.cityProv===v?" selected":""}>${v}</option>`).join("")}</select></div>
    </div>
    <fieldset class="fld"><legend>Type de contrat</legend>${seg("p-contract",CONTRACTS,"radio",pub.contract)}</fieldset>
    <fieldset class="fld"><legend>Horaire</legend><div class="seg">${Object.entries(SCHEDULES).map(([k,v],i)=>`<input type="radio" name="p-schedule" id="p-sch-${i}" value="${k}"${pub.schedule===k?" checked":""}><label for="p-sch-${i}">${v}</label>`).join("")}</div></fieldset>
    <fieldset class="fld" id="f-pay"><legend>Salaire indicatif</legend>
      ${seg("p-paymode",["Montant fixe","Fourchette"],"radio",pub.payMode==="fourchette"?"Fourchette":"Montant fixe").replace('class="seg"','class="seg seg-pay"')}
      <div class="pay-row">
        <span class="pay-word" id="payWordFrom"${pub.payMode==="fourchette"?"":" hidden"}>Entre</span>
        <span class="pay-amount"><input id="p-pay-min" type="text" inputmode="decimal" data-k="payMin" value="${esc(pub.payMin)}" placeholder="${pub.payMode==="fourchette"?"2 400":"2 600"}" aria-label="${pub.payMode==="fourchette"?"Montant minimum":"Montant"}"><span aria-hidden="true">€</span></span>
        <span class="pay-word" id="payWordAnd"${pub.payMode==="fourchette"?"":" hidden"}>et</span>
        <span class="pay-amount" id="payMaxWrap"${pub.payMode==="fourchette"?"":" hidden"}><input id="p-pay-max" type="text" inputmode="decimal" data-k="payMax" value="${esc(pub.payMax)}" placeholder="2 900" aria-label="Montant maximum"><span aria-hidden="true">€</span></span>
        <select id="p-unit" data-k="unit" aria-label="Base du salaire">${PAY_UNITS.map(u=>`<option${pub.unit===u?" selected":""}>${u}</option>`).join("")}</select>
      </div>
      <span class="hint">Facultatif, mais les annonces avec un salaire reçoivent plus de candidatures. Ex. 15,50 € brut / heure, ou entre 2 400 € et 2 900 € brut / mois.</span>
    </fieldset>
    <fieldset class="fld"><legend>Urgence <small class="opt">(facultatif)</small></legend><div class="seg seg-urg">${URGENCES.map(([v,l],i)=>`<input type="radio" name="p-urgent" id="p-urg-${i}" value="${v}"${pub.urgent===v?" checked":""}><label for="p-urg-${i}">${l}</label>`).join("")}</div><p class="hint">Laissez vide pour une annonce normale. Recliquez sur un choix pour le retirer.</p></fieldset>
    <div class="fld"><label for="p-desc">À propos de l'établissement</label><textarea id="p-desc" data-k="desc" rows="2" maxlength="300" placeholder="Ex. Restaurant-brasserie de 120 couverts sur la Grand-Place.">${esc(pub.desc)}</textarea><span class="hint">Une ou deux phrases : type d'établissement, taille, ambiance.</span></div>
    ${bulletsFld("tasks","Vos missions","Ex. Encadrer 8 serveurs")}
    ${bulletsFld("profile","Profil recherché","Ex. 3 ans comme responsable de salle")}`;
  if(s===2) body=`
    <div class="fld" id="f-company"><label for="p-company">Nom de l'établissement *</label><input id="p-company" type="text" data-k="company" value="${esc(pub.company)}" autocomplete="organization" placeholder="Ex. Brasserie du Parc"></div>
    <div class="fld" id="f-logo"><span class="lbl">Logo de l'établissement <small class="opt">(facultatif)</small></span>
      <div class="logo-row"><span id="logoPrev">${avatar({logo:pub.logo,company:pub.company||"?"})}</span>
        <label class="btn btn-ghost btn-sm" for="p-logo">${pub.logo?"Changer le logo":"Ajouter un logo"}</label><input id="p-logo" class="sr" type="file" accept="image/png,image/jpeg,image/webp">
        <button type="button" class="btn-link" id="logoDel"${pub.logo?"":" hidden"}>Retirer</button></div>
      <span class="hint">PNG, JPG ou WebP, 5 Mo maximum. Il s'affiche à côté de vos annonces. Un logo carré rend mieux.</span></div>
    <div class="row2">
      <div class="fld"><label for="p-contact">Personne de contact</label><input id="p-contact" type="text" data-k="contact" value="${esc(pub.contact)}" autocomplete="name"></div>
      <div class="fld" id="f-pphone"><label for="p-phone">Téléphone *</label><input id="p-phone" type="tel" data-k="phone" value="${esc(pub.phone)}" inputmode="tel" autocomplete="tel" placeholder="+32 470 12 34 56"><span class="hint">13 chiffres maximum.</span></div>
    </div>
    <div class="fld" id="f-pemail"><label for="p-email">Email pour recevoir les candidatures *</label><input id="p-email" type="email" data-k="email" value="${esc(pub.email)}" autocomplete="email" placeholder="Ex. contact@brasserie.be" required></div>
    <div class="fld"><span class="lbl">Avantages</span>
      <label class="check"><input type="checkbox" id="p-housing" data-k="housing"${pub.housing?" checked":""}> Logement possible</label>
      <label class="check"><input type="checkbox" id="p-tips" data-k="tips"${pub.tips?" checked":""}> Pourboires</label></div>
    <div class="fld" id="f-perk"><label for="p-perk">Autre avantage <span style="font-weight:500;color:var(--muted)">(facultatif)</span></label><input id="p-perk" type="text" data-k="perk" maxlength="40" value="${esc(pub.perk)}" placeholder="Ex. Repas offert, Prime de fin d'année"><span class="hint">Un seul avantage, 40 caractères maximum.</span></div>`;
  if(s===3){ body=`
    <fieldset class="fld"><legend>Choisissez votre formule <span style="font-weight:500;color:var(--muted)">${FREE?"(gratuit pendant le lancement)":"(prix HTVA)"}</span></legend><div class="plans">${Object.entries(PLANS).map(([k,p])=>`<div class="plan"><input type="radio" name="p-plan" id="plan-${k}" value="${k}"${pub.plan===k?" checked":""}><label for="plan-${k}"><b>${planTitle(p)}</b><span class="price">${FREE?`<s style="font-size:.9rem;color:var(--muted)">${p.price} €</s> 0 €`:`${p.price} €`}</span><span class="desc">${p.desc}</span></label></div>`).join("")}</div></fieldset>
    <div class="fld" id="maxAppsRow"${pub.plan==="extra"?" hidden":""}><label for="p-maxapps">Nombre maximum de candidatures</label><select id="p-maxapps">${maxOptions()}</select><p class="hint">L'offre affichera « Complet » et sera floutée une fois ce nombre atteint.</p></div>
    <div class="row2" id="shiftFields"${pub.plan==="extra"?"":" hidden"}>
      <div class="fld" id="f-sdate"><label for="p-sdate">Date du shift *</label><input id="p-sdate" type="date" data-k="shiftDate" min="${todayISO()}" value="${esc(pub.shiftDate)}"></div>
      <div class="fld" id="f-stime"><label for="p-stime">Horaire du shift *</label><input id="p-stime" type="text" data-k="shiftTime" maxlength="30" placeholder="Ex. 18 h – 1 h" value="${esc(pub.shiftTime)}"></div>
    </div>
    ${(FREE||!SHORTLIST)?"":`<div class="addon"><label class="check"><input type="checkbox" id="p-itw" data-k="interview"${pub.interview?" checked":""}> <span><b>Option Shortlist, +${ITW} € HTVA.</b><br>${ITW_TXT}.</span></label></div>`}
    <p class="note" id="guarNote"${["essentiel","boost"].includes(pub.plan)?"":" hidden"}><b>${GUARANTEE.split(" : ")[0]} :</b> ${GUARANTEE.split(" : ")[1]}</p>
    ${FREE?`<p class="launch" role="note"><b>Lancement :</b> publication gratuite.</p>`:""}
    <fieldset class="fld" id="payMethod"${pubTotal().ttc>0?"":" hidden"}><legend>Moyen de paiement</legend><div class="seg"><input type="radio" name="p-method" id="pm-0" value="bancontact"${pub.method==="bancontact"?" checked":""}><label for="pm-0">Bancontact</label><input type="radio" name="p-method" id="pm-1" value="carte"${pub.method==="carte"?" checked":""}><label for="pm-1">Carte Visa / Mastercard</label></div></fieldset>
    <div class="total" id="totals">${totalsHtml()}</div>
    ${FREE?"":`<p class="paynote"><span class="paylogos"><span>Bancontact</span><span>VISA</span><span>MC</span></span> Paiement Bancontact / carte (démo). Aucun débit réel. Facture avec n° TVA envoyée par email.</p>`}`;}
  const nav = `<div class="step-nav">${s>1?`<button type="button" class="btn btn-ghost" id="prevStep"${pub.paying?" disabled":""}>${t("prev")}</button>`:""}
    ${s<3?`<button type="submit" class="btn btn-primary">${t("next")}</button>`:`<button type="submit" class="btn btn-primary" id="payBtn"${pub.paying?" disabled":""}>${pub.paying?`<span class="spinner" aria-hidden="true"></span> Publication en cours…`:payLabel()}</button>`}</div>`;
  return `<div class="wrap page">
    <div style="display:grid;gap:6px"><span class="eyebrow">Espace employeur</span><h1 style="font-size:clamp(1.8rem,6vw,2.4rem)">${t("cta_post")}</h1><p style="color:var(--ink-2)">${FREE?`3 étapes, environ 3 minutes. <b>Gratuit ${FREE_LABEL}.</b> En version finale, la publication se fait depuis votre compte employeur gratuit.`:"3 étapes, environ 3 minutes. Prix HTVA."}</p></div>
    <div class="steps"><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progression"><i style="width:${pct}%"></i></div>
      <ol>${["step1","step2","step3"].map((k,i)=>`<li${i+1===s?' aria-current="step"':""}${i+1<s?' class="past"':""}>${i+1}. ${t(k)}</li>`).join("")}</ol></div>
    <div class="pub-grid">
      <form id="pubForm" class="card" novalidate>${body}${nav}</form>
      <div class="preview-wrap"><span class="eyebrow">${t("preview")}</span><ul class="jobs" id="pubPreview">${jobCard(previewJob(),true)}</ul>
        <p class="note">Les candidats voient votre annonce comme ceci dans la liste, avec le descriptif à dérouler.</p></div>
    </div></div>`;
}
function updatePreview(){const p=$("#pubPreview"); if(p) p.innerHTML=jobCard(previewJob(),true);
  const tt=$("#totals"); if(tt){tt.innerHTML=totalsHtml(); const pb=$("#payBtn"); if(pb&&!pub.paying) pb.textContent=payLabel();
    const sf=$("#shiftFields"); if(sf) sf.hidden=pub.plan!=="extra";
    const mr=$("#maxAppsRow"), ms=$("#p-maxapps"); if(mr){ mr.hidden=pub.plan==="extra"; if(ms && ms.dataset.plan!==pub.plan){ ms.innerHTML=maxOptions(); ms.dataset.plan=pub.plan; } } const gn=$("#guarNote"); if(gn) gn.hidden=!["essentiel","boost"].includes(pub.plan);
    const pm=$("#payMethod"); if(pm) pm.hidden=!(pubTotal().ttc>0);
    const ch=$("#codeHint"); if(ch){ch.textContent=codeOk()?"✓ Code appliqué : annonce offerte (hors Shortlist).":"Offre de lancement : gratuit 3 mois pour les 50 premiers établissements."; ch.style.color=codeOk()?"var(--sage)":""; ch.style.fontWeight=codeOk()?"700":"";}}}
function resetPub(){Object.assign(pub,{logo:"",step:1,title:"",pay:"",payMode:"fixe",payMin:"",payMax:"",desc:"",tasks:["","",""],profile:["",""],urgent:"",done:null,interview:false,lastItw:false,plan:"essentiel",shiftDate:"",shiftTime:""});}
function bindPublish(){
  const again=$("#pubAgain"); if(again){again.onclick=()=>{resetPub();render();window.scrollTo(0,0);};return;}
  const form=$("#pubForm"); updatePreview();
  form.addEventListener("change",e=>{ if(e.target.id!=="p-logo") return; const f=e.target.files&&e.target.files[0]; if(!f) return;
    setErr("f-logo","");
    if(!/^image\/(png|jpeg|webp)$/.test(f.type)) return setErr("f-logo","Choisissez une image PNG, JPG ou WebP.");
    if(f.size>5*1024*1024) return setErr("f-logo","Image trop lourde : 5 Mo maximum.");
    resizeLogo(f).then(url=>{ pub.logo=url; refreshLogo(); updatePreview(); }).catch(()=>setErr("f-logo","Cette image n'a pas pu être lue. Essayez-en une autre.")); });
  form.addEventListener("click",e=>{ if(e.target.id!=="logoDel") return; pub.logo=""; const i=$("#p-logo"); if(i) i.value=""; refreshLogo(); updatePreview(); });
  form.addEventListener("input",e=>{const el=e.target;
    if(el.type==="tel") limitPhone(el);
    if(el.dataset.k) pub[el.dataset.k]= el.type==="checkbox"?el.checked:el.value;
    if(el.name==="p-contract") pub.contract=el.value; if(el.name==="p-schedule") pub.schedule=el.value;
    if(el.name==="p-paymode"){ pub.payMode=el.value==="Fourchette"?"fourchette":"fixe"; const r=pub.payMode==="fourchette";
      ["payWordFrom","payWordAnd","payMaxWrap"].forEach(id=>{const n=$("#"+id); if(n) n.hidden=!r;});
      const mi=$("#p-pay-min"); if(mi){mi.placeholder=r?"2 400":"2 600"; mi.setAttribute("aria-label",r?"Montant minimum":"Montant");} }
    if(["p-pay-min","p-pay-max","p-paymode","p-unit"].includes(el.id)||el.name==="p-paymode"){ pub.pay=payCheck().pay; setErr("f-pay",""); }
    if(["p-city","p-city-other","p-city-prov"].includes(el.id)){ const o=pub.cityChoice===CITY_OTHER; const row=$("#cityOtherRow"); if(row) row.hidden=!o;
      if(el.id==="p-city" && o){ const ci=$("#p-city-other"); if(ci) ci.focus(); }
      syncCity(); setErr("f-city-other",""); setErr("f-city-prov",""); }
    if(el.dataset.list) pub[el.dataset.list][+el.dataset.i]=el.value;
    if(el.id==="p-maxapps") pub.maxApps=+el.value;
    if(el.name==="p-urgent") pub.urgent=el.value; if(el.name==="p-plan") pub.plan=el.value; if(el.name==="p-method") pub.method=el.value;
    const errFld={"p-code":"f-code","p-sdate":"f-sdate","p-stime":"f-stime","p-title":"f-title","p-company":"f-company","p-phone":"f-pphone","p-email":"f-pemail"}[el.id]; if(errFld) setErr(errFld,"");
    updatePreview();});
  form.addEventListener("keydown",e=>{const el=e.target; if(e.key==="Enter" && el.dataset && el.dataset.list){ e.preventDefault(); addPoint(el.dataset.list,+el.dataset.i+1); }});
  form.addEventListener("click",e=>{const ad=e.target.closest("[data-add]"); if(ad){ addPoint(ad.dataset.add); return; }
    const dl=e.target.closest("[data-del]"); if(dl){ const [k,i]=dl.dataset.del.split(":"); pub[k].splice(+i,1); if(!pub[k].length) pub[k].push(""); redrawPoints(k, Math.min(+i,pub[k].length-1)); updatePreview(); return; }
    const lb=e.target.closest('label[for^="p-urg-"]'); if(!lb) return; const inp=$("#"+lb.htmlFor);
    if(inp && inp.checked){ e.preventDefault(); inp.checked=false; pub.urgent=""; updatePreview(); }});
  const prev=$("#prevStep"); if(prev) prev.onclick=()=>{pub.step--;render();window.scrollTo(0,0);};
  form.addEventListener("submit",e=>{e.preventDefault();
    if(pub.step===1){ const pc=payCheck(); setErr("f-title",pub.title.trim()?"":"Indiquez l'intitulé du poste."); setErr("f-pay",pc.err);
      let cityErr=false;
      if(pub.cityChoice===CITY_OTHER){ const okN=cityName(pub.cityOther).length>=2, okP=!!pub.cityProv;
        setErr("f-city-other",okN?"":"Indiquez le nom de la ville."); setErr("f-city-prov",okP?"":"Choisissez la province.");
        cityErr=!okN||!okP; if(pub.title.trim()&&cityErr){ (!okN?$("#p-city-other"):$("#p-city-prov")).focus(); } }
      if(!pub.title.trim()){$("#p-title").focus();return;}
      if(cityErr) return;
      syncCity();
      if(pc.err){ (pc.err.includes("maximum")?$("#p-pay-max"):$("#p-pay-min")).focus(); return; }
      pub.pay=pc.pay; }
    if(pub.step===2){ const em=pub.email.trim(), okC=!!pub.company.trim(), okP=phoneOk(pub.phone), okE=!!em&&emailOk(em);
      setErr("f-company",okC?"":"Indiquez le nom de l'établissement."); setErr("f-pphone",okP?"":"Indiquez un numéro valide (9 à 13 chiffres), par ex. +32 470 12 34 56.");
      setErr("f-pemail",okE?"":(em?"Adresse email invalide (ex. contact@brasserie.be).":"Indiquez l'adresse email qui recevra les candidatures."));
      if(!okC||!okP||!okE){(!okC?$("#p-company"):!okP?$("#p-phone"):$("#p-email")).focus();return;} }
    if(pub.step<3){pub.step++;render();window.scrollTo(0,0);return;}
    if(pub.paying) return;
    const x=pub.plan==="extra", okD=!x||(!!pub.shiftDate&&pub.shiftDate>=todayISO()), okT=!x||!!pub.shiftTime.trim(), okK=!pub.code.trim()||codeOk();
    setErr("f-sdate",okD?"":(pub.shiftDate?"La date du shift est déjà passée.":"Indiquez la date du shift."));
    setErr("f-stime",okT?"":"Indiquez l'horaire du shift, par ex. 18 h – 1 h.");
    setErr("f-code",okK?"":"Code inconnu. Vérifiez l'orthographe ou laissez le champ vide.");
    if(!okD||!okT||!okK){(!okD?$("#p-sdate"):!okT?$("#p-stime"):$("#p-code")).focus();return;}
    pub.paying=true; render();
    setTimeout(()=>{
      const pj=previewJob(), free=codeOk();
      const j=Object.assign(pj,{pay:pub.pay||"À convenir",unit:pub.pay?pub.unit:"",id:nextId++,at:Date.now(),mine:true,interview:pub.interview,plan:pub.plan,free,maxApps:pub.plan==="extra"?0:pub.maxApps,
        desc:pub.desc.trim()||`${pub.company} recrute : ${pub.title}.`,tasks:points(pub.tasks),profile:points(pub.profile),phoneEmp:pub.phone});
      if(pub.cityChoice===CITY_OTHER && !PROV[j.city]) PROV[j.city]=pub.cityProv;
      jobs.push(j); pub.paying=false; pub.done=j; pub.lastItw=pub.interview;
      toast(pubTotal().ttc>0?"Paiement accepté. Annonce publiée.":"Annonce publiée gratuitement.");
      render(); window.scrollTo(0,0);
    },1200);
  });
}

/* ---------- Pricing ---------- */
const FAQ=[["Combien de temps mon annonce reste-t-elle en ligne ?","14 jours pour l'Annonce Silver, 30 jours pour l'Annonce Gold (en tête du site les 7 premiers jours). L'Annonce Bronze, pour les shifts urgents, reste 24 h en ligne."],
 ["Combien coûte une annonce ?","Bronze 29 € HTVA (24 h en ligne, shift urgent, contact par WhatsApp), Silver 59 € HTVA (14 jours, candidatures par e-mail, offre partagée sur nos réseaux, garantie), Gold 99 € HTVA (30 jours dont 7 en tête du site, badge Gold et encadré doré, offre partagée sur nos réseaux, garantie). TVA 21 % en sus."],
 ["Qu'est-ce que l'Annonce Bronze ?","Pour remplacer quelqu'un en urgence, aujourd'hui ou demain : indiquez la date et l'horaire du shift, l'annonce porte le badge Urgent, reste 24 h en ligne et les candidats vous contactent directement par WhatsApp. Elle apparaît en tête des offres urgentes, avec un compte à rebours."],
 ["Quelle est la Garantie "+BRAND+" ?","Si votre annonce Silver ou Gold ne reçoit aucune candidature pendant sa durée, elle est prolongée gratuitement de 10 jours, sans démarche de votre part."],
 ["Comment fonctionne l'option Shortlist ?",`${ITW_TXT}, avec un compte rendu pour chacun. ${ITW} € HTVA par annonce. ${REG_NOTE}`],
 ["Les candidats doivent-ils créer un compte ?","Non. Ils postulent en 30 secondes avec prénom, téléphone, statut et commune, ou via WhatsApp pour les annonces urgentes. C'est gratuit pour eux."],
 ["Puis-je publier un flexi-job ou un job étudiant ?","Oui. Choisissez Flexi-job, Étudiant ou Extra comme type de contrat. Les candidats peuvent filtrer sur ces statuts."],
 ["Recevrai-je une facture ?","Oui, une facture conforme avec numéro de TVA (21 %) est envoyée par email après chaque paiement Bancontact ou carte. Les prix sont indiqués HTVA."]];
if(!SHORTLIST){ const k=FAQ.findIndex(f=>f[0]==="Comment fonctionne l'option Shortlist ?"); if(k>=0) FAQ.splice(k,1); }
const CONTACT = (subj) => `mailto:contact@gohoreca.be?subject=${encodeURIComponent(subj)}`;
function viewPricing(){
  const card=(k,hot,extra)=>{const p=PLANS[k];return `<div class="pcard${hot?" hot":""}">${hot?'<span class="flag">Le plus choisi</span>':""}<h3>${planTitle(p)}</h3>
    <div class="amount">${FREE?`0 € <small>au lieu de ${p.price} € HTVA</small>`:`${p.price} € <small>HTVA</small>`}</div><ul>${extra.map(x=>`<li>${x}</li>`).join("")}</ul>
    <a class="btn ${hot?"btn-primary":"btn-ghost"} btn-block" href="#publier" data-plan="${k}">${FREE?"Publier gratuitement":t("choose")}</a></div>`;};
  return `<div class="wrap page">
    <div class="price-head"><span class="eyebrow">${t("nav_pricing")}</span><h1>${t("pricing_t")}</h1><p style="color:var(--ink-2)">${FREE?"Pendant le lancement, toutes les annonces sont gratuites. Ensuite : à l'annonce, ou en illimité pour 1 mois. Candidatures illimitées, sans commission à l'embauche.":"Vous payez à l'annonce, sans engagement ni commission à l'embauche."}</p></div>
    <div class="price-grid">
      ${card("extra",false,["24 h en ligne","Idéale pour un shift urgent","Date et horaire du shift affichés","Badge Urgent","Les candidats vous contactent directement par WhatsApp"])}
      ${card("essentiel",true,["14 jours en ligne","Idéale pour un saisonnier, un étudiant, un CDD","Candidatures par e-mail","20 candidatures maximum (réglable)","Offre partagée sur les réseaux","Garantie "+BRAND+" incluse"])}
      ${card("boost",false,["30 jours en ligne","7 jours en tête du site","Idéale pour recruter un CDI","Candidatures illimitées (réglable)","Badge Gold et encadré doré","Offre partagée sur les réseaux","Garantie "+BRAND+" incluse"])}
    </div>
    <div class="guarantee" role="note"><b>Garantie ${BRAND}</b><span>Aucune candidature pendant la durée de votre annonce Silver ou Gold ? Elle est prolongée gratuitement.</span></div>
    ${(FREE||!SHORTLIST)?"":`<section class="service" aria-labelledby="svcT"><div style="display:grid;gap:10px"><span class="eyebrow" style="color:inherit;opacity:.7">Option Shortlist</span>
      <h2 id="svcT">Pas le temps de trier ? On interviewe pour vous.</h2>
      <p style="opacity:.9">${ITW_TXT}.</p>
      <p style="font-size:.78rem;opacity:.75">${REG_NOTE}</p></div>
      <div style="display:grid;gap:12px"><div class="amount">+${ITW} € <small style="color:var(--bg);opacity:.75">HTVA par annonce</small></div><a class="btn" href="#publier" data-itw="1">Ajouter à mon annonce</a></div></section>`}
    <div class="soon"><span><b>Plusieurs établissements ?</b> Groupes et chaînes : contactez-nous pour un tarif adapté.</span><a class="btn btn-ghost btn-sm" href="${CONTACT("Tarif groupe "+BRAND)}">Nous contacter</a></div>
    <section class="faq" aria-labelledby="faqT"><h2 id="faqT" style="font-size:1.5rem;margin-bottom:6px">${t("faq")}</h2>
      ${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>
    <section class="card" aria-label="Informations légales" style="display:grid;gap:8px;font-size:.9rem;color:var(--ink-2)"><h2 style="font-size:1.1rem;color:var(--ink)">Mentions légales & RGPD</h2>
      <p>${BRAND} (démo) · Rue fictive 1, 1000 Bruxelles · TVA BE 0000.000.000. ${REG_NOTE} Les données des candidats sont transmises uniquement à l'employeur concerné et supprimées après 6 mois. Droit d'accès et d'effacement : privacy@gohoreca.be (démo).</p></section>
  </div>`;
}
function bindPricing(){document.querySelectorAll("[data-plan]").forEach(a=>a.addEventListener("click",()=>{pub.plan=a.dataset.plan;pub.done=null;pub.step=1;}));
  const i=document.querySelector("[data-itw]"); if(i) i.addEventListener("click",()=>{pub.interview=true;pub.done=null;pub.step=1;});}

/* ---------- Employer ---------- */
const itwAsked=new Set(), revealed=new Set();
function viewEmployer(){
  const mine=jobs.filter(j=>j.mine).sort((a,b)=>b.at-a.at);
  const apps=applications.filter(a=>mine.some(j=>j.id===a.jobId));
  const fresh=apps.filter(a=>a.fresh).length;
  return `<div class="wrap page">
    <div style="display:grid;gap:6px"><span class="eyebrow">Espace employeur · démo</span><h1 style="font-size:clamp(1.8rem,6vw,2.4rem)">${t("my_title")}</h1><p style="color:var(--ink-2)">Compte démo : Brasserie Le Tram 92 et Le Comptoir de la Batte.</p></div>
    <div class="stats"><div class="stat"><b>${mine.length}</b><span>Annonces actives</span></div><div class="stat"><b>${apps.length}</b><span>Candidatures</span></div><div class="stat"><b>${fresh}</b><span>Nouvelles</span></div></div>
    <div class="emp-grid" style="display:grid;gap:12px">${mine.map(j=>{const n=applications.filter(a=>a.jobId===j.id).length;return `<div class="myjob" data-testid="myjob">
      <div class="myjob-head"><div style="min-width:0"><h3>${esc(j.title)}</h3><p style="color:var(--ink-2);font-size:.9rem">${ghOf(j)} · ${esc(j.company)} · ${esc(j.city)} · ${ago(j.at)}</p></div>
      <span class="count-pill">${n}<small>${t("candidates")}</small></span></div>
      <div class="meta" style="margin:0">${badges(j)}${j.interview?'<span class="tag b-house">Présélection incluse</span>':""}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary btn-sm" href="#candidats-${j.id}">Voir les candidats</a><a class="btn btn-ghost btn-sm" href="#offre-${j.id}">Voir l'annonce</a></div></div>`;}).join("")}</div>
    <p class="note">Démo : postulez à « Chef de partie » (Bruxelles) ou à une annonce que vous publiez. La candidature apparaît ici aussitôt.</p>
    <a class="btn btn-primary" href="#publier" style="justify-self:start">${t("cta_post")}</a>
  </div>`;
}
function viewCandidates(j){
  if(!j||!j.mine) return viewEmployer();
  const list=applications.filter(a=>a.jobId===j.id).sort((a,b)=>b.at-a.at);
  return `<div class="wrap page">
    <a class="back" href="#employeur">${ICON.back} ${t("my_title")}</a>
    <div style="display:grid;gap:6px"><span class="eyebrow">Annonce ${ghOf(j)} · ${esc(j.company)} · ${esc(j.city)}</span><h1 style="font-size:clamp(1.6rem,5vw,2.2rem)">${esc(j.title)}</h1><p style="color:var(--ink-2)">${list.length} ${t("candidates")}</p></div>
    ${(j.interview||itwAsked.has(String(j.id)))?`<p class="inline-confirm" role="status">Shortlist activée : notre recruteur interviewe les candidats et vous présente les 3 meilleurs en 7 jours.${j.interview?"":` +${ITW} € HTVA sur votre prochaine facture.`}</p>`
      :(FREE||!SHORTLIST)?"":`<div class="addon" style="display:grid;gap:10px"><p><b>Pas le temps d'appeler tout le monde ?</b> Option Shortlist : ${ITW_TXT.charAt(0).toLowerCase()+ITW_TXT.slice(1)}.</p><button type="button" class="btn btn-ghost btn-sm" style="justify-self:start" data-itw-ask="${j.id}">${t("ask_itw")} (+${ITW} € HTVA)</button></div>`}
    ${list.length?`<div class="cand-list" style="display:grid;gap:12px">${list.map((a,i)=>{const key=j.id+"-"+a.at;return `<div class="cand${a.fresh?" fresh":""}" data-testid="cand">
      <div class="cand-head"><span class="avatar" aria-hidden="true">${initials(a.name)}</span><div style="min-width:0;flex:1"><h3 style="font-size:1.1rem">${esc(a.name)} ${a.fresh?'<span class="tag b-house">Nouveau</span>':""}</h3>
        <p style="font-size:.88rem;color:var(--ink-2)"><b>${esc(a.statut||"–")}</b> · ${esc(a.commune||"–")} · ${esc(a.exp)} · ${esc(a.avail)} · ${(a.langs||[]).map(esc).join(" / ")||"–"}${a.cv?" · CV : "+esc(a.cv):""}</p></div>
        <span style="font-size:.8rem;color:var(--muted);flex:none">${ago(a.at)}</span></div>
      <p>Tél. <span class="phone">${esc(a.phone)}</span>${a.email?` · <span class="phone">${esc(a.email)}</span>`:""}</p>
      <div class="cand-actions">
        <a class="btn btn-ghost btn-sm" href="tel:${esc(a.phone.replace(/[^+0-9]/g,""))}">${t("call")}</a>
        <a class="btn btn-wa btn-sm" href="https://wa.me/${esc(a.phone.replace(/[^0-9]/g,""))}?text=${encodeURIComponent("Bonjour "+a.name+", merci pour votre candidature « "+j.title+" ». Êtes-vous disponible pour un essai ?")}" target="_blank" rel="noopener">${t("whatsapp")}</a>
      </div></div>`;}).join("")}</div>`
      :`<div class="empty"><p>Pas encore de candidature. Les candidats postulent souvent dans les 24 h.</p><a class="btn btn-ghost" href="#offre-${j.id}">Voir l'annonce</a></div>`}
  </div>`;
}
function bindCandidates(j){document.querySelectorAll("[data-itw-ask]").forEach(b=>b.addEventListener("click",()=>{
  const k=b.dataset.itwAsk;
  if(b.dataset.armed){itwAsked.add(k);render();toast("Shortlist demandée");return;}
  b.dataset.armed="1";b.textContent=`Confirmer : ${ITW} € HTVA`;b.classList.remove("btn-ghost");b.classList.add("btn-primary");}));}

/* ---------- SEO : schema.org JobPosting (Google for Jobs) ---------- */
const EMP_TYPE = {"CDI":"FULL_TIME","CDD":"TEMPORARY","Flexi-job":"PART_TIME","Étudiant":"PART_TIME","Extra":"PER_DIEM","Indépendant":"CONTRACTOR"};
function salaryLd(j){const nums=(String(j.pay).match(/\d[\d\s\u202f.]*(?:,\d+)?/g)||[]).map(x=>parseFloat(x.replace(/[\s\u202f.]/g,"").replace(",","."))).filter(n=>n>0);
  if(!nums.length||!/heure|mois/.test(j.unit)) return undefined; const unit=/heure/.test(j.unit)?"HOUR":"MONTH";
  return {"@type":"MonetaryAmount",currency:"EUR",value:{"@type":"QuantitativeValue",...(nums.length>1?{minValue:nums[0],maxValue:nums[1]}:{value:nums[0]}),unitText:unit}};}
function setJobLd(j){const old=document.getElementById("jobLd"); if(old) old.remove(); if(!j||!isLive(j)) return;
  const ld={"@context":"https://schema.org/","@type":"JobPosting",title:j.title,
    description:`<p>${esc(j.desc)}</p>`+(j.tasks&&j.tasks.length?`<ul>${j.tasks.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""),
    identifier:{"@type":"PropertyValue",name:BRAND,value:String(j.id)},
    datePosted:new Date(j.at).toISOString(),validThrough:new Date(expiresAt(j)).toISOString(),
    employmentType:EMP_TYPE[j.contract]||"OTHER",industry:"Horeca",directApply:true,
    hiringOrganization:{"@type":"Organization",name:j.company},
    jobLocation:{"@type":"Place",address:{"@type":"PostalAddress",addressLocality:j.city,addressRegion:PROV[j.city]||"",addressCountry:"BE"}}};
  const sal=salaryLd(j); if(sal) ld.baseSalary=sal;
  const el=document.createElement("script"); el.type="application/ld+json"; el.id="jobLd"; el.textContent=JSON.stringify(ld);
  (document.head||document.body).appendChild(el);}

/* ---------- Router ---------- */
function route(){
  const h=(location.hash||"#offres").slice(1);
  let m;
  if((m=h.match(/^offre-([\w-]+)$/))){const j=jobs.find(j=>j.id==m[1]);return {nav:"offres",html:viewDetail(j),bind:()=>setJobLd(j)};}
  if((m=h.match(/^postuler-([\w-]+)$/))){const j=jobs.find(j=>j.id==m[1]);return {nav:"offres",html:viewApply(j),bind:()=>bindApply(j)};}
  if((m=h.match(/^candidats-(\d+)$/))){const j=jobs.find(j=>j.id==m[1]);return {nav:"employeur",html:viewCandidates(j),bind:()=>bindCandidates(j)};}
  if(h==="publier") return {nav:"publier",html:viewPublish(),bind:bindPublish};
  if(h==="tarifs") return {nav:"tarifs",html:viewPricing(),bind:bindPricing};
  if(h==="employeur") return {nav:"employeur",html:viewEmployer()};
  return {nav:"offres",html:viewHome(),bind:bindHome};
}
let lastHash=null;
function render(){
  const r=route();
  const ld=document.getElementById("jobLd"); if(ld) ld.remove();
  $("#app").innerHTML=r.html;
  document.body.classList.toggle("home", r.html.startsWith('<section class="hero">'));
  if(r.bind) r.bind();
  document.querySelectorAll("[data-nav]").forEach(a=>a.toggleAttribute("aria-current",false));
  document.querySelectorAll(`[data-nav="${r.nav}"]`).forEach(a=>a.setAttribute("aria-current","page"));
  applyStatic();
}
function applyStatic(){
  document.documentElement.lang=LANG==="nl"?"nl-BE":"fr-BE";
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-brand]").forEach(el=>el.textContent=BRAND);
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
  document.title=BRAND+" · Jobs Horeca";
}
window.addEventListener("hashchange",()=>{$("#toast").hidden=true; if(pub.done && location.hash!=="#publier") resetPub(); render(); if(location.hash!==lastHash){window.scrollTo(0,0);} lastHash=location.hash; const m=$("#app"); if(m) m.focus({preventScroll:true});});
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{LANG=b.dataset.lang;try{localStorage.setItem("gohoreca_lang",LANG);}catch(e){} render();}));
render();
/* Offres réelles enregistrées dans Supabase : ajoutées aux offres de démonstration. */
const DB_PLAN={bronze:"extra",silver:"essentiel",gold:"boost"};
function fromDb(r){const f=DB_PLAN[r.formule]?r.formule:"silver", e=r.etablissements||{};
  return {id:r.id,num:r.numero||0,db:true,plan:DB_PLAN[f],extra72:f==="bronze",boost:f==="gold",title:r.titre,cat:r.categorie,company:e.nom||"",logo:e.logo_url||"",city:r.ville,
    contract:r.contrat,schedule:r.horaire||"",pay:r.salaire||"",unit:r.unite||"",at:Date.parse(r.publiee_le)||Date.now(),urgent:r.urgence||"",
    tips:!!r.pourboires,housing:!!r.logement,maxApps:r.max_candidatures==null?undefined:r.max_candidatures,appsCount:r.nb_candidatures||0,perk:(r.avantages||[])[0]||"",desc:r.description||"",tasks:r.missions||[],profile:r.profil||[]};}
if(window.HC_DB) HC_DB.offres().then(rows=>{ if(!rows.length) return;
  const known=new Set(jobs.map(j=>String(j.id)));
  rows.map(fromDb).filter(j=>!known.has(j.id)).forEach(j=>jobs.push(j));
  const m=location.hash.match(/^#(?:offre|postuler)-([\w-]+)$/), waiting=m&&HC_DB.estUuid(m[1]);
  if(location.hash!=="#publier" && (waiting || !/^#postuler-/.test(location.hash))) render();
}).catch(()=>{ /* base injoignable : le site garde les offres de démonstration */ });
