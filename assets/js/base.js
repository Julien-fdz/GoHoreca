/* Go!Horeca : connexion à la base Supabase (partagée par le site et l'app).
   L'adresse du projet et la clé « publishable » sont publiques par nature :
   la sécurité vient des règles (RLS) de la base, pas du secret de cette clé.
   Ne jamais mettre ici la clé service_role ni un mot de passe. */
(function () {
  "use strict";
  var URL_BASE = "https://uqkgsjsofyzxtjutigmu.supabase.co";
  var KEY = "sb_publishable_zbg0tax-5RMzWg9l9QTN1g_e5KqAxwE";
  var TIMEOUT = 8000;

  function call(path, opts) {
    opts = opts || {};
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, TIMEOUT) : null;
    var headers = Object.assign({ apikey: KEY }, opts.headers || {});
    return fetch(URL_BASE + path, {
      method: opts.method || "GET",
      headers: headers,
      body: opts.body,
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      if (!r.ok) {
        return r.text().then(function (t) { var e = new Error("HTTP " + r.status); e.status = r.status; e.detail = t; throw e; });
      }
      return r.status === 204 || r.status === 201 && opts.noBody ? null : r.json().catch(function () { return null; });
    }, function (err) { if (timer) clearTimeout(timer); throw err; });
  }

  /* Offres en ligne (publiées, non expirées), avec le nom et le logo de l'établissement. */
  function offres() {
    var cols = "id,numero,titre,categorie,contrat,horaire,ville,salaire,unite,urgence,debut,description," +
      "missions,profil,avantages,logement,pourboires,formule,whatsapp,publiee_le,expire_le,en_tete_jusqu_au," +
      "max_candidatures,nb_candidatures," +
      "etablissements(nom,logo_url)";
    var url = function (c) { return "/rest/v1/offres?select=" + encodeURIComponent(c) + "&order=publiee_le.desc&limit=200"; };
    /* Base pas encore à jour (scripts 3 ou 4 non collés) : on relit sans les colonnes manquantes. */
    var sansNumero = cols.replace("numero,", "");
    var sansLimite = sansNumero.replace("max_candidatures,nb_candidatures,", "");
    var repli = function (c) { return function (err) { if (err && err.status === 400) return call(url(c)); throw err; }; };
    return call(url(cols))
      .catch(repli(sansNumero))
      .catch(repli(sansLimite))
      .then(function (rows) { return Array.isArray(rows) ? rows : []; });
  }

  function randomId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  /* Dépôt du CV dans l'espace privé « cv ». Renvoie le chemin du fichier. */
  function deposerCv(file) {
    var ext = (file.name.split(".").pop() || "pdf").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "pdf";
    var path = "candidatures/" + randomId() + "." + ext;
    return call("/storage/v1/object/cv/" + path, {
      method: "POST",
      headers: { "Content-Type": file.type || "application/octet-stream", "x-upsert": "false" },
      body: file
    }).then(function () { return path; });
  }

  /* Envoi d'une candidature (sans relecture : les candidats ne peuvent pas lire la table). */
  function postuler(c, file) {
    var envoi = file ? deposerCv(file) : Promise.resolve(null);
    return envoi.then(function (cvPath) {
      var row = Object.assign({}, c, { cv_path: cvPath });
      return call("/rest/v1/candidatures", {
        method: "POST",
        headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(row),
        noBody: true
      });
    });
  }

  function estUuid(id) { return typeof id === "string" && /^[0-9a-f-]{36}$/i.test(id); }

  /* Numéro d'annonce lisible : GH-1024. Accepte « GH-1024 », « gh1024 », « 1024 » ou « n°1024 ». */
  function numeroAnnonce(n) { return n ? "GH-" + n : ""; }
  function lireNumero(texte) {
    var m = String(texte || "").trim().match(/^(?:gh|n°|no|#)?\s*-?\s*(\d{3,7})$/i);
    return m ? +m[1] : null;
  }

  window.HC_DB = { offres: offres, postuler: postuler, estUuid: estUuid, numeroAnnonce: numeroAnnonce, lireNumero: lireNumero };
})();
