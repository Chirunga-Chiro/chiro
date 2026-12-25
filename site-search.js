(() => {
  "use strict";
  if (window.__siteSearch) return;
  window.__siteSearch = true;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const txt = (el) => (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const call = (fn, ...a) =>
    typeof window[fn] === "function" ? window[fn](...a) : undefined;
  const debounce = (fn, ms) => {
    let t;
    return (...a) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...a), ms);
    };
  };
  const reduceMotion = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("reduced-motion");

  const UI = {
    en: {
      label: "Search…",
      aria: "Search this site",
      placeholder: "Search skills, projects, experience, settings…",
      clear: "Clear",
      close: "Close search",
      best: "Best answer",
      closestLabel: "Closest answer",
      actionLabel: "Quick action",
      results: "Results",
      related: "Related answers",
      noExact: "No exact match for",
      didYouMean: "Did you mean",
      nothing: "I couldn't find that on this site yet.",
      closestHint: "Here are the closest topics instead.",
      askForm: "Ask via the contact form",
      prefill: (q) => `Hi, I was looking for: ${q}\n\n`,
      goTo: (n) => `Go to ${n}`,
      open: "Open",
      actionHint: "Press Enter to apply.",
      quick: "Jump to",
      suggested: "Try searching for",
      recent: "Recent searches",
      clearRecent: "Clear",
      count: (n) => (n === 1 ? "1 result" : `${n} results`),
      fNav: "navigate",
      fSel: "select",
      fEsc: "close",
      types: {
        home: "Home",
        about: "About",
        experience: "Experience",
        skill: "Skill",
        repo: "Repository",
        project: "Project",
        contact: "Contact",
        action: "Action",
        section: "Section",
      },
      sugg: [
        "skills",
        "experience",
        "React",
        "contact",
        "projects",
        "dark mode",
      ],
      act: {
        theme: "Toggle dark / light theme",
        en: "Switch language to English",
        sw: "Switch language to Kiswahili",
        fr: "Switch language to French",
        bigger: "Increase text size",
        smaller: "Decrease text size",
        contrast: "Toggle high contrast",
        links: "Toggle underlined links",
        spacing: "Toggle reading spacing",
        motion: "Toggle reduced motion",
        reset: "Reset accessibility settings",
      },
      ans: {
        contact: (n, e) =>
          `You can reach ${n || "me"} through the contact form${e ? ` or by email at ${e}` : ""}.`,
        experience: (r) =>
          `${r ? `Current role: ${r}. ` : ""}The journey section lists every position in order.`,
        skills: (l) => `Core areas: ${l}.`,
        projects: (l) => `Featured projects: ${l}.`,
        github: (s, r) =>
          `${s ? `GitHub: ${s}. ` : ""}${r ? `Recently updated repositories: ${r}.` : "Public repositories are listed in the GitHub section."}`,
      },
    },
    sw: {
      label: "Tafuta…",
      aria: "Tafuta kwenye tovuti",
      placeholder: "Tafuta ujuzi, miradi, uzoefu, mipangilio…",
      clear: "Futa",
      close: "Funga utafutaji",
      best: "Jibu bora",
      closestLabel: "Jibu la karibu zaidi",
      actionLabel: "Kitendo cha haraka",
      results: "Matokeo",
      related: "Majibu yanayohusiana",
      noExact: "Hakuna inayolingana kabisa na",
      didYouMean: "Je, ulimaanisha",
      nothing: "Sikuweza kupata hilo kwenye tovuti hii bado.",
      closestHint: "Hizi ndizo mada za karibu zaidi.",
      askForm: "Uliza kupitia fomu ya mawasiliano",
      prefill: (q) => `Habari, nilikuwa natafuta: ${q}\n\n`,
      goTo: (n) => `Nenda kwa ${n}`,
      open: "Fungua",
      actionHint: "Bonyeza Enter kutekeleza.",
      quick: "Ruka hadi",
      suggested: "Jaribu kutafuta",
      recent: "Utafutaji wa hivi karibuni",
      clearRecent: "Futa",
      count: (n) => (n === 1 ? "Tokeo 1" : `Matokeo ${n}`),
      fNav: "sogeza",
      fSel: "chagua",
      fEsc: "funga",
      types: {
        home: "Nyumbani",
        about: "Kuhusu",
        experience: "Uzoefu",
        skill: "Ujuzi",
        repo: "Hazina",
        project: "Mradi",
        contact: "Mawasiliano",
        action: "Kitendo",
        section: "Sehemu",
      },
      sugg: [
        "ujuzi",
        "uzoefu",
        "React",
        "mawasiliano",
        "miradi",
        "mandhari ya giza",
      ],
      act: {
        theme: "Badili mandhari ya giza / mwanga",
        en: "Badili lugha kuwa Kiingereza",
        sw: "Badili lugha kuwa Kiswahili",
        fr: "Badili lugha kuwa Kifaransa",
        bigger: "Ongeza ukubwa wa herufi",
        smaller: "Punguza ukubwa wa herufi",
        contrast: "Washa/zima tofauti kali",
        links: "Washa/zima mistari chini ya viungo",
        spacing: "Washa/zima nafasi ya kusoma",
        motion: "Washa/zima kupunguza mwendo",
        reset: "Weka upya mipangilio ya ufikivu",
      },
      ans: {
        contact: (n, e) =>
          `Unaweza kuwasiliana na ${n || "mimi"} kupitia fomu ya mawasiliano${e ? ` au barua pepe ${e}` : ""}.`,
        experience: (r) =>
          `${r ? `Nafasi ya sasa: ${r}. ` : ""}Sehemu ya safari inaorodhesha kila nafasi kwa mpangilio.`,
        skills: (l) => `Maeneo makuu: ${l}.`,
        projects: (l) => `Miradi teule: ${l}.`,
        github: (s, r) =>
          `${s ? `GitHub: ${s}. ` : ""}${r ? `Hazina zilizosasishwa hivi karibuni: ${r}.` : "Hazina za umma zimeorodheshwa kwenye sehemu ya GitHub."}`,
      },
    },
    fr: {
      label: "Rechercher…",
      aria: "Rechercher sur le site",
      placeholder: "Rechercher compétences, projets, expérience, réglages…",
      clear: "Effacer",
      close: "Fermer la recherche",
      best: "Meilleure réponse",
      closestLabel: "Réponse la plus proche",
      actionLabel: "Action rapide",
      results: "Résultats",
      related: "Réponses liées",
      noExact: "Aucune correspondance exacte pour",
      didYouMean: "Vouliez-vous dire",
      nothing: "Je n'ai pas encore trouvé cela sur ce site.",
      closestHint: "Voici les sujets les plus proches.",
      askForm: "Demander via le formulaire de contact",
      prefill: (q) => `Bonjour, je cherchais : ${q}\n\n`,
      goTo: (n) => `Aller à ${n}`,
      open: "Ouvrir",
      actionHint: "Appuyez sur Entrée pour appliquer.",
      quick: "Accès rapide",
      suggested: "Essayez de chercher",
      recent: "Recherches récentes",
      clearRecent: "Effacer",
      count: (n) => (n === 1 ? "1 résultat" : `${n} résultats`),
      fNav: "naviguer",
      fSel: "choisir",
      fEsc: "fermer",
      types: {
        home: "Accueil",
        about: "À propos",
        experience: "Expérience",
        skill: "Compétence",
        repo: "Dépôt",
        project: "Projet",
        contact: "Contact",
        action: "Action",
        section: "Section",
      },
      sugg: [
        "compétences",
        "expérience",
        "React",
        "contact",
        "projets",
        "mode sombre",
      ],
      act: {
        theme: "Basculer thème clair / sombre",
        en: "Passer la langue en anglais",
        sw: "Passer la langue en swahili",
        fr: "Passer la langue en français",
        bigger: "Agrandir le texte",
        smaller: "Réduire le texte",
        contrast: "Activer/désactiver le contraste élevé",
        links: "Activer/désactiver le soulignement des liens",
        spacing: "Activer/désactiver l'espacement de lecture",
        motion: "Activer/désactiver la réduction des animations",
        reset: "Réinitialiser l'accessibilité",
      },
      ans: {
        contact: (n, e) =>
          `Vous pouvez joindre ${n || "moi"} via le formulaire de contact${e ? ` ou par e-mail à ${e}` : ""}.`,
        experience: (r) =>
          `${r ? `Poste actuel : ${r}. ` : ""}La section parcours liste chaque poste dans l'ordre.`,
        skills: (l) => `Domaines clés : ${l}.`,
        projects: (l) => `Projets phares : ${l}.`,
        github: (s, r) =>
          `${s ? `GitHub : ${s}. ` : ""}${r ? `Dépôts récemment mis à jour : ${r}.` : "Les dépôts publics sont listés dans la section GitHub."}`,
      },
    },
  };
  const ui = () =>
    UI[(document.documentElement.lang || "en").slice(0, 2)] || UI.en;
  const ICON = {
    home: "🏠",
    about: "👤",
    experience: "💼",
    skill: "🧩",
    repo: "📦",
    project: "🚀",
    contact: "✉️",
    action: "⚡",
    section: "📍",
  };

  const ACTIONS = [
    {
      id: "theme",
      kw: "dark light theme mode night day appearance giza mwanga mandhari sombre clair nuit",
      run: () => call("toggleTheme"),
    },
    {
      id: "en",
      kw: "language english en lugha kiingereza langue anglais",
      run: () => call("setLanguage", "en"),
    },
    {
      id: "sw",
      kw: "language swahili kiswahili sw lugha langue",
      run: () => call("setLanguage", "sw"),
    },
    {
      id: "fr",
      kw: "language french francais fr lugha kifaransa langue",
      run: () => call("setLanguage", "fr"),
    },
    {
      id: "bigger",
      kw: "text font size bigger larger increase zoom accessibility herufi kubwa ukubwa taille texte agrandir",
      run: () => call("adjustFontScale", 0.1),
    },
    {
      id: "smaller",
      kw: "text font size smaller decrease reduce accessibility herufi ndogo taille texte reduire",
      run: () => call("adjustFontScale", -0.1),
    },
    {
      id: "contrast",
      kw: "contrast high accessibility tofauti kali contraste eleve",
      run: () => call("toggleContrast"),
    },
    {
      id: "links",
      kw: "underline links accessibility viungo mstari souligner liens",
      run: () => call("toggleUnderlineLinks"),
    },
    {
      id: "spacing",
      kw: "spacing reading dyslexia accessibility nafasi kusoma espacement lecture",
      run: () => call("toggleReadableSpacing"),
    },
    {
      id: "motion",
      kw: "motion animation reduce accessibility mwendo animations reduire",
      run: () => call("toggleReduceMotion"),
    },
    {
      id: "reset",
      kw: "reset accessibility defaults weka upya reinitialiser",
      run: () => call("resetAccessibility"),
    },
  ];

  const strip = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const norm = (s) =>
    strip(String(s || "").toLowerCase())
      .replace(/node\.?js/g, "nodejs")
      .replace(/c\+\+/g, "cpp")
      .replace(/ci\s*\/\s*cd/g, "cicd")
      .replace(/ui\s*\/\s*ux/g, "uiux ui ux")
      .replace(/m-?pesa/g, "mpesa")
      .replace(/e-mail/g, "email");
  const flat = (s) =>
    String(s)
      .split("")
      .map((ch) => {
        const x = strip(ch).toLowerCase();
        return x.length === 1 ? x : " ";
      })
      .join("");
  const words = (s) =>
    norm(s)
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
  const STOP = new Set(
    (
      "a an the and or of to in on for with is are was were be been i me my you your we our it its this that these those what which who whom how do does did can could would should will about from at by as if so not no yes there here also very more most him her his she he they them their am have has had get got just than then too but " +
      "na ya wa la kwa ni katika kuhusu je nini nani gani yangu wako yako hii hiyo huu huo " +
      "le les un une des du de et ou en pour avec est sont je moi mon ma mes tu ton ta tes il elle nous vous qui que quoi comment sur dans par au aux ce cette ces"
    ).split(" "),
  );
  const stem = (w) => {
    if (w.length > 4) w = w.replace(/(ing|ers|er|ed|es|s|ly)$/, "");
    if (w.length > 3) w = w.replace(/e$/, "");
    return w;
  };
  const tokens = (s) =>
    words(s)
      .filter((w) => w.length > 1 && !STOP.has(w))
      .map(stem);

  const CLUSTERS = [
    "contact email mail message reach hire hiring talk touch enquiry inquiry available wasiliana barua pepe ujumbe contacter courriel embaucher recruter",
    "experience career job employment work role position history journey timeline background resume cv safari uzoefu parcours carriere emploi",
    "project portfolio build built app application product showcase featured miradi mradi projet projets realisation",
    "skill stack tech technology tools expertise know knowledge proficient ujuzi teknolojia competence competences",
    "frontend front react typescript javascript js ts html css tailwind ui web interface responsive component",
    "backend node nodejs python postgresql postgres sql database db api rest graphql server express",
    "design designer uiux ux ui figma prototype wireframe accessibility visual brand system mbuni muundo creative",
    "mobile android ios flutter native pwa app crossplatform responsive simu",
    "devops docker nginx cicd github actions deploy deployment linux performance vitals infrastructure cloud server",
    "github git repo repository repositories open source opensource code contribution hazina chanzo depot",
    "about who bio introduction profile person yourself kuhusu apropos presentation mimi",
    "accessibility a11y contrast font text screen reader disabled ufikivu accessibilite",
    "language languages translate translation english swahili kiswahili french francais lugha langue",
    "theme dark light mode night appearance",
    "ecommerce shop store commerce checkout inventory merchant shopping",
    "habit activity tracker offline sync companion fitness",
    "years year experience long many miaka annees",
    "client customer satisfied testimonial wateja clients",
    "social linkedin twitter x profile follow network",
    "security secure auth authentication encryption",
  ].map((s) => s.split(" ").map(stem));
  const CL_IDX = new Map();
  CLUSTERS.forEach((c, i) =>
    c.forEach((t) => {
      if (!CL_IDX.has(t)) CL_IDX.set(t, []);
      if (!CL_IDX.get(t).includes(i)) CL_IDX.get(t).push(i);
    }),
  );

  const mk = (s) => new Set(s.split(" ").flatMap((w) => [w, stem(w)]));
  const INTENT = {
    contact: mk(
      "contact email mail hire hiring reach message talk touch enquiry inquiry available wasiliana barua pepe ujumbe contacter courriel embaucher recruter",
    ),
    experience: mk(
      "experience years year career job history background resume cv role employer company uzoefu miaka safari parcours annees carriere emploi",
    ),
    skills: mk(
      "skill skills stack tech technology technologies tools expertise ujuzi teknolojia competence competences proficient",
    ),
    projects: mk(
      "project projects portfolio built showcase miradi mradi projet projets realisation",
    ),
    github: mk(
      "github git repo repos repository repositories opensource hazina depot depots",
    ),
    about: mk(
      "about who bio yourself introduction kuhusu mimi propos presentation qui",
    ),
  };

  function lev(a, b, max) {
    const la = a.length,
      lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    let pp = null,
      p = Array.from({ length: lb + 1 }, (_, j) => j);
    for (let i = 1; i <= la; i++) {
      const c = [i];
      let min = i;
      for (let j = 1; j <= lb; j++) {
        let v = Math.min(
          p[j] + 1,
          c[j - 1] + 1,
          p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
        if (
          pp &&
          i > 1 &&
          j > 1 &&
          a[i - 1] === b[j - 2] &&
          a[i - 2] === b[j - 1]
        )
          v = Math.min(v, pp[j - 2] + 1);
        c[j] = v;
        if (v < min) min = v;
      }
      if (min > max) return max + 1;
      pp = p;
      p = c;
    }
    return p[lb];
  }

  function quality(q, t) {
    if (q === t) return 1;
    if (q.length >= 3 && t.startsWith(q)) return 0.75;
    if (t.length >= 4 && q.startsWith(t)) return 0.6;
    const max = q.length >= 8 ? 2 : q.length >= 4 ? 1 : 0;
    if (
      max &&
      Math.abs(q.length - t.length) <= max &&
      (q.length >= 6 || q[0] === t[0]) &&
      lev(q, t, max) <= max
    )
      return 0.5;
    return 0;
  }

  let docs = [],
    vocab = new Set();
  const secLabel = (id) => txt($(`.nav-link[href="#${id}"]`)) || id;
  const personName = () =>
    txt($(".hero h1 .highlight")) || txt($(".avatar-caption"));

  function buildIndex() {
    const out = [],
      L = ui();
    const push = (d) => {
      d.tags = (d.tags || []).filter(Boolean);
      d.body = d.body || "";
      d.extra = d.extra || "";
      out.push(d);
    };
    const hero = $("#home");
    if (hero)
      push({
        type: "home",
        section: "home",
        el: hero,
        title: txt($("#hero-heading", hero)),
        extra: "home intro welcome hello",
        body: [
          txt($(".hero-content > p", hero)),
          $$(".hero-stat", hero)
            .map(
              (s) =>
                `${txt($(".hero-stat-number", s))} ${txt($(".hero-stat-label", s))}`,
            )
            .join(". "),
        ].join(" "),
      });
    const ab = $("#about .about-text");
    if (ab)
      push({
        type: "about",
        section: "about",
        el: $("#about .about-content") || ab,
        title: txt($("h3", ab)),
        body: $$("p", ab).map(txt).join(" "),
        tags: $$(".highlight-text", ab).map(txt),
        extra: "about bio who profile introduction",
      });
    $$("#journey .timeline-item").forEach((it) =>
      push({
        type: "experience",
        section: "journey",
        el: $(".timeline-content", it) || it,
        title: `${txt($("h3", it))} — ${txt($("h4", it))}`,
        meta: txt($(".timeline-date", it)),
        body: txt($("p", it)),
        extra: "experience career job work employment role company",
      }),
    );
    $$("#skills .skill-card").forEach((c) =>
      push({
        type: "skill",
        section: "skills",
        el: c,
        title: txt($("h3", c)),
        body: txt($("p", c)),
        tags: $$(".skill-pill", c).map(txt),
        extra: "skill stack technology expertise",
      }),
    );
    $$("#projects .project-card").forEach((c) =>
      push({
        type: "project",
        section: "projects",
        el: c,
        title: txt($("h3", c)),
        body: txt($(".project-content p", c)),
        tags: $$(".tag", c).map(txt),
        extra: "project portfolio featured work built",
      }),
    );
    $$("#repos-container .repo-card").forEach((c) => {
      const a = $(".repo-link", c),
        dot = $(".language-dot", c);
      push({
        type: "repo",
        section: "github",
        el: c,
        href: a ? a.href : "",
        title: txt($("h3", c)),
        body: txt($("p", c)),
        tags: dot ? [txt(dot.parentElement)] : [],
        extra: "github repository repo open source code",
      });
    });
    const gh = $("#github");
    if (gh)
      push({
        type: "section",
        section: "github",
        el: gh,
        title: txt($("h2", gh)),
        extra: "github open source activity stats followers repositories",
        body: [
          txt($(".section-subtitle", gh)),
          $$("#github-stats .stat-card", gh)
            .map(
              (c) => `${txt($(".stat-number", c))} ${txt($(".stat-label", c))}`,
            )
            .join(". "),
        ].join(" "),
      });
    Object.entries({
      journey: "#journey .timeline-content h3",
      skills: "#skills .skill-card h3",
      projects: "#projects .project-content h3",
    }).forEach(([id, sel]) => {
      const s = $("#" + id);
      if (s)
        push({
          type: "section",
          section: id,
          el: s,
          title: txt($("h2", s)),
          body: txt($(".section-subtitle", s)),
          tags: $$(sel).map(txt),
        });
    });
    const ct = $("#contact");
    if (ct) {
      push({
        type: "contact",
        section: "contact",
        el: ct,
        title: txt($("h2", ct)),
        extra: "contact hire message email form reach",
        body: [
          txt($(".section-subtitle", ct)),
          $$(".form-group label", ct).map(txt).join(", "),
        ].join(" "),
      });
      $$(".social-link", ct).forEach((a) =>
        push({
          type: "contact",
          section: "contact",
          el: a,
          href: a.href,
          title: a.getAttribute("aria-label") || txt(a),
          body: a.href.replace(/^mailto:/, ""),
          extra: "social profile link contact",
        }),
      );
    }
    ACTIONS.forEach((a) =>
      push({
        type: "action",
        section: "",
        title: L.act[a.id],
        extra: a.kw,
        run: a.run,
      }),
    );

    vocab = new Set();
    out.forEach((d) => {
      const tf = new Map();
      const put = (s, w) =>
        tokens(s).forEach((t) => tf.set(t, (tf.get(t) || 0) + w));
      put(d.title, 4);
      put(d.tags.join(" "), 3);
      put(d.extra, 2);
      put(d.meta || "", 1.5);
      put(d.body, 1);
      d.tf = tf;
      d.ntitle = norm(d.title);
      d.norm = norm(`${d.title} ${d.body} ${d.tags.join(" ")}`);
      words(`${d.title} ${d.body} ${d.tags.join(" ")} ${d.extra}`).forEach(
        (w) => {
          if (w.length >= 3 && !STOP.has(w)) vocab.add(w);
        },
      );
    });
    return out;
  }

  function parseQuery(raw) {
    const all = words(raw);
    const content = all.filter((w) => w.length > 1 && !STOP.has(w));
    const use = content.length ? content : all.filter((w) => w.length > 1);
    const terms = [],
      seen = new Set();
    use.forEach((w) => {
      const s = stem(w);
      if (!seen.has(s)) {
        seen.add(s);
        terms.push({ raw: w, stem: s });
      }
    });
    const exp = new Map();
    terms.forEach((t) =>
      (CL_IDX.get(t.stem) || []).forEach((ci) =>
        CLUSTERS[ci].forEach((e) => {
          if (!seen.has(e)) exp.set(e, 0.35);
        }),
      ),
    );
    return { raw, all, terms, exp, norm: use.join(" ") };
  }

  function search(Q) {
    const N = docs.length,
      sc = docs.map((d) => ({ d, score: 0, matched: 0, exact: 0 }));
    const run = (term, w, orig) => {
      const m = docs.map((d) => {
        let s = 0,
          ex = false;
        for (const [tok, tw] of d.tf) {
          const ql = quality(term, tok);
          if (ql) {
            s += tw * ql;
            if (ql >= 0.6) ex = true;
          }
        }
        return { s, ex };
      });
      const df = m.reduce((a, x) => a + (x.s > 0), 0);
      if (!df) return;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      m.forEach((x, i) => {
        if (x.s > 0) {
          const r = sc[i];
          r.score += (w * idf * 2 * x.s) / (x.s + 1.5);
          if (orig) {
            r.matched++;
            if (x.ex) r.exact++;
          }
        }
      });
    };
    Q.terms.forEach((t) => run(t.stem, 1, true));
    Q.exp.forEach((w, t) => run(t, w, false));
    const nq = Q.norm;
    sc.forEach((r) => {
      if (!r.score) return;
      r.score *= 0.6 + 0.4 * (r.matched / Math.max(1, Q.terms.length));
      if (nq.length > 2) {
        if (r.d.ntitle.includes(nq)) r.score += 3;
        else if (r.d.norm.includes(nq)) r.score += 1;
      }
      if (r.d.type === "section") r.score *= 0.85;
    });
    const ranked = sc
      .filter((r) => r.score > 0.05)
      .sort((a, b) => b.score - a.score);
    const hits = ranked.filter((r) => r.exact > 0),
      top = hits.length ? hits[0].score : 0;
    const exact = hits.filter((r) => r.score >= top * 0.22).slice(0, 8);
    const related = ranked
      .filter((r) => !exact.includes(r))
      .slice(0, exact.length >= 4 ? 2 : exact.length ? 3 : 6);
    return { exact, related };
  }

  function suggest(Q) {
    let changed = false;
    const fixed = Q.terms.map((t) => {
      const w = t.raw;
      if (w.length < 4 || vocab.has(w) || docs.some((d) => d.tf.has(t.stem)))
        return w;
      const max = w.length >= 7 ? 2 : 1;
      let best = null,
        bd = 9,
        bp = -1;
      for (const v of vocab) {
        if (Math.abs(v.length - w.length) > max) continue;
        const d = lev(w, v, max);
        if (d > max) continue;
        let p = 0;
        while (p < w.length && w[p] === v[p]) p++;
        if (d < bd || (d === bd && p > bp)) {
          bd = d;
          bp = p;
          best = v;
        }
      }
      if (best) {
        changed = true;
        return best;
      }
      return w;
    });
    return changed ? fixed.join(" ") : "";
  }

  function detectIntent(Q) {
    let best = null,
      bc = 0;
    for (const [id, set] of Object.entries(INTENT)) {
      let c = 0;
      Q.all.forEach((w) => {
        if (set.has(w) || set.has(stem(w))) c++;
      });
      if (c > bc) {
        bc = c;
        best = id;
      }
    }
    return best;
  }

  function bestSentence(body, terms, max = 220) {
    if (!body) return "";
    const sents = body.match(/[^.!?]+[.!?]?/g) || [body];
    let best = sents[0],
      bs = -1;
    sents.forEach((s) => {
      const ws = new Set(tokens(s));
      let sc = 0;
      terms.forEach((t) => {
        if (ws.has(t.stem)) sc += 1;
        else
          for (const w of ws)
            if (t.stem.length >= 3 && w.startsWith(t.stem)) {
              sc += 0.6;
              break;
            }
      });
      if (sc > bs) {
        bs = sc;
        best = s;
      }
    });
    best = best.trim();
    return best.length > max
      ? best.slice(0, max - 1).replace(/\s+\S*$/, "") + "…"
      : best;
  }
  function hl(text, terms) {
    text = String(text || "");
    if (!terms.length) return esc(text);
    const n = flat(text),
      re = /[a-z0-9]+/g;
    let out = "",
      last = 0,
      m;
    while ((m = re.exec(n))) {
      const w = m[0],
        s = stem(w);
      if (
        terms.some(
          (t) => s === t.stem || (t.raw.length >= 3 && w.startsWith(t.raw)),
        )
      ) {
        out +=
          esc(text.slice(last, m.index)) +
          "<mark>" +
          esc(text.slice(m.index, m.index + w.length)) +
          "</mark>";
        last = m.index + w.length;
      }
    }
    return out + esc(text.slice(last));
  }

  const goCta = (label, el, focus) => ({
    label,
    run: () => {
      close();
      goTo(el, focus);
    },
  });

  function intentAnswer(id, L) {
    const A = L.ans,
      of = (t) => docs.filter((d) => d.type === t),
      ctas = [],
      tags = [];
    const sec = (s) => goCta(L.goTo(secLabel(s)), $("#" + s));
    let text = "";
    switch (id) {
      case "contact": {
        const m = docs.find((d) => d.href && d.href.startsWith("mailto:")),
          email = m ? m.href.replace(/^mailto:/, "") : "";
        text = A.contact(personName(), email);
        ctas.push(goCta(L.goTo(secLabel("contact")), $("#contact"), true));
        if (email)
          ctas.push({
            label: email,
            run: () => {
              close();
              location.href = "mailto:" + email;
            },
          });
        break;
      }
      case "experience": {
        tags.push(
          ...$$(".hero-stat").map(
            (s) =>
              `${txt($(".hero-stat-number", s))} ${txt($(".hero-stat-label", s))}`,
          ),
        );
        const e = of("experience")[0];
        text = A.experience(e ? `${e.title} (${e.meta})` : "");
        ctas.push(sec("journey"));
        break;
      }
      case "skills":
        text = A.skills(
          of("skill")
            .map((d) => d.title)
            .join(", "),
        );
        tags.push(...new Set(of("skill").flatMap((d) => d.tags)));
        tags.length = Math.min(tags.length, 8);
        ctas.push(sec("skills"));
        break;
      case "projects":
        text = A.projects(
          of("project")
            .map((d) => d.title)
            .join(", "),
        );
        ctas.push(sec("projects"));
        break;
      case "github":
        text = A.github(
          $$("#github-stats .stat-card")
            .slice(0, 2)
            .map(
              (c) => `${txt($(".stat-number", c))} ${txt($(".stat-label", c))}`,
            )
            .join(" · "),
          of("repo")
            .slice(0, 3)
            .map((d) => d.title)
            .join(", "),
        );
        ctas.push(sec("github"));
        break;
      case "about":
        text = txt($("#about .about-text p:not(.tagline)"));
        ctas.push(sec("about"));
        break;
      default:
        return null;
    }
    return text ? { label: L.best, html: esc(text), tags, ctas } : null;
  }

  function extractive(d, Q, L, label) {
    const sn = bestSentence(d.body, Q.terms);
    let html = `<strong>${hl(d.title, Q.terms)}</strong>`;
    if (d.meta) html += ` <span class="ss-dim">(${esc(d.meta)})</span>`;
    if (sn) html += `<br>${hl(sn, Q.terms)}`;
    const ext = d.href && !d.href.startsWith("#");
    return {
      label,
      html,
      tags: d.tags.slice(0, 6),
      ctas: [
        {
          label: ext ? `${L.open} ↗` : L.goTo(secLabel(d.section)),
          run: () => activate(d),
        },
      ],
    };
  }

  function makeAnswer(Q, res) {
    const L = ui(),
      top = res.exact[0],
      intent = detectIntent(Q);
    if (intent) {
      const set = INTENT[intent],
        extra = Q.terms.filter((t) => !set.has(t.stem) && !set.has(t.raw));
      if (!extra.length || !top) {
        const a = intentAnswer(intent, L);
        if (a) return a;
      }
    }
    if (top && top.d.type === "action")
      return {
        label: L.actionLabel,
        html: `<strong>${esc(top.d.title)}</strong><br>${esc(L.actionHint)}`,
        tags: [],
        ctas: [{ label: top.d.title, run: () => activate(top.d) }],
      };
    if (top) return extractive(top.d, Q, L, L.best);
    const rel = res.related.find((r) => r.d.type !== "action");
    if (rel) return extractive(rel.d, Q, L, L.closestLabel);
    return {
      label: L.best,
      html: `${esc(L.nothing)} ${esc(L.closestHint)}`,
      tags: [],
      ctas: [{ label: L.askForm, run: () => askForm(Q.raw) }],
    };
  }

  function goTo(el, focusName) {
    if (!el) return;
    const reduce = reduceMotion(),
      isSec = el.matches("section");
    el.classList.add("ss-target");
    if (el.classList.contains("reveal")) el.classList.add("active");
    setTimeout(() => {
      el.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: isSec ? "start" : "center",
      });
      if (!isSec) {
        el.classList.remove("ss-flash");
        void el.offsetWidth;
        el.classList.add("ss-flash");
        setTimeout(() => el.classList.remove("ss-flash"), 1900);
      }
      if (focusName)
        setTimeout(
          () => {
            const n = $("#name");
            if (n) n.focus({ preventScroll: true });
          },
          reduce ? 0 : 650,
        );
    }, 30);
  }
  function askForm(q) {
    close();
    const m = $("#message");
    if (m) m.value = ui().prefill(q);
    goTo($("#contact"));
    setTimeout(() => {
      if (m) m.focus({ preventScroll: true });
    }, 700);
  }
  function activate(d) {
    if (!d) return;
    saveRecent(ref.input.value);
    close();
    if (d.type === "action") {
      setTimeout(() => d.run && d.run(), 0);
      return;
    }
    if (d.href) {
      if (d.href.startsWith("mailto:")) location.href = d.href;
      else window.open(d.href, "_blank", "noopener");
      return;
    }
    goTo(d.el, d.section === "contact");
  }

  const RK = "ss_recent";
  const getRecent = () => {
    try {
      return JSON.parse(localStorage.getItem(RK) || "[]")
        .filter((s) => typeof s === "string")
        .slice(0, 5);
    } catch (e) {
      return [];
    }
  };
  const saveRecent = (q) => {
    q = (q || "").trim();
    if (q.length < 2) return;
    try {
      localStorage.setItem(
        RK,
        JSON.stringify(
          [
            q,
            ...getRecent().filter((x) => x.toLowerCase() !== q.toLowerCase()),
          ].slice(0, 5),
        ),
      );
    } catch (e) {}
  };
  const clearRecent = () => {
    try {
      localStorage.removeItem(RK);
    } catch (e) {}
  };

  const state = { open: false, items: [], ctas: [], active: -1, last: null };
  const ref = {};

  const chip = (q) =>
    `<button type="button" class="ss-chip" data-q="${esc(q)}">${esc(q)}</button>`;
  function itemHTML(d, terms) {
    const L = ui(),
      i = state.items.push(d) - 1;
    const sn = d.type === "action" ? "" : bestSentence(d.body, terms, 140);
    const tags = d.tags
      .slice(0, 3)
      .map((t) => `<span class="ss-tag">${hl(t, terms)}</span>`)
      .join("");
    const ext = d.href && !d.href.startsWith("mailto:");
    return `<li class="ss-item" role="option" id="ss-o${i}" data-i="${i}" aria-selected="false"><span class="ss-ico" aria-hidden="true">${ICON[d.type] || "•"}</span><span class="ss-main"><span class="ss-t">${hl(d.title, terms)}</span>${sn ? `<span class="ss-s">${hl(sn, terms)}</span>` : ""}<span class="ss-meta"><span class="ss-badge">${esc(L.types[d.type] || "")}</span>${tags}</span></span><span class="ss-go" aria-hidden="true">${ext ? "↗" : "↵"}</span></li>`;
  }
  const groupHTML = (title, rows, terms) =>
    `<div class="ss-group" role="presentation">${esc(title)}</div><ul role="presentation">${rows.map((r) => itemHTML(r.d, terms)).join("")}</ul>`;
  function answerHTML(a) {
    const idx = a.ctas.map((c) => state.ctas.push(c) - 1);
    return (
      `<section class="ss-answer"><div class="ss-answer-label"><span aria-hidden="true">✦</span> ${esc(a.label)}</div><p class="ss-answer-text">${a.html}</p>` +
      (a.tags.length
        ? `<div class="ss-tags">${a.tags.map((t) => `<span class="ss-tag">${esc(t)}</span>`).join("")}</div>`
        : "") +
      (idx.length
        ? `<div class="ss-ctas">${idx.map((n, k) => `<button type="button" class="ss-cta${k ? " alt" : ""}" data-cta="${n}">${esc(a.ctas[k].label)}</button>`).join("")}</div>`
        : "") +
      "</section>"
    );
  }
  function topicsHTML() {
    const L = ui();
    const quick = $$(".nav-link")
      .map((a) => {
        const h = a.getAttribute("href") || "";
        return {
          type: "section",
          section: h.slice(1),
          el: h.length > 1 ? $(h) : null,
          title: txt(a),
          body: "",
          tags: [],
        };
      })
      .filter((d) => d.el);
    return (
      `<div class="ss-group">${esc(L.suggested)}</div><div class="ss-chips">${L.sugg.map(chip).join("")}</div>` +
      `<div class="ss-group">${esc(L.quick)}</div><div role="listbox" id="ss-listbox" aria-label="${esc(L.quick)}"><ul role="presentation">${quick.map((d) => itemHTML(d, [])).join("")}</ul></div>`
    );
  }
  function emptyHTML() {
    const L = ui(),
      rec = getRecent();
    let h = "";
    if (rec.length) {
      const n =
        state.ctas.push({
          run: () => {
            clearRecent();
            render("");
          },
        }) - 1;
      h += `<div class="ss-group"><span>${esc(L.recent)}</span><button type="button" class="ss-link" data-cta="${n}">${esc(L.clearRecent)}</button></div><div class="ss-chips">${rec.map(chip).join("")}</div>`;
    }
    return h + topicsHTML();
  }

  function render(raw) {
    const L = ui(),
      q = (raw || "").trim();
    state.items = [];
    state.ctas = [];
    state.active = -1;
    let html = "",
      total = 0;
    if (!q) html = emptyHTML();
    else {
      const Q = parseQuery(q),
        res = search(Q),
        dym = suggest(Q),
        ans = makeAnswer(Q, res);
      if (!res.exact.length || dym) {
        const lead = res.exact.length
          ? ""
          : `${esc(L.noExact)} “<strong>${esc(q)}</strong>”. `;
        html += `<p class="ss-note">${lead}${dym ? `${esc(L.didYouMean)} ${chip(dym)}?` : ""}</p>`;
      }
      if (ans) html += answerHTML(ans);
      let list = "";
      if (res.exact.length) list += groupHTML(L.results, res.exact, Q.terms);
      if (res.related.length) list += groupHTML(L.related, res.related, []);
      total = res.exact.length + res.related.length;
      html += list
        ? `<div role="listbox" id="ss-listbox" aria-label="${esc(L.results)}">${list}</div>`
        : topicsHTML();
    }
    ref.body.innerHTML = html;
    ref.body.scrollTop = 0;
    ref.count.textContent = total ? L.count(total) : "";
    if (q && state.items.length) setActive(0, false);
    else setActive(-1);
  }
  function setActive(i, scroll = true) {
    const els = $$(".ss-item", ref.body);
    els.forEach((el, k) => el.setAttribute("aria-selected", String(k === i)));
    state.active = i;
    if (i >= 0 && els[i]) {
      ref.input.setAttribute("aria-activedescendant", els[i].id);
      if (scroll) els[i].scrollIntoView({ block: "nearest" });
    } else ref.input.removeAttribute("aria-activedescendant");
  }
  const move = (d) => {
    const n = state.items.length;
    if (n)
      setActive(
        state.active < 0 ? (d > 0 ? 0 : n - 1) : (state.active + d + n) % n,
      );
  };

  function open(prefill = "") {
    call("closeAllPanels");
    call("setMenuState", false);
    docs = buildIndex();
    state.last = document.activeElement;
    state.open = true;
    ref.overlay.hidden = false;
    document.documentElement.classList.add("ss-lock");
    ref.trigger.setAttribute("aria-expanded", "true");
    applyLabels();
    ref.input.value = prefill;
    toggleClear();
    render(prefill);
    ref.input.focus();
    ref.input.select();
  }
  function close() {
    if (!state.open) return;
    state.open = false;
    ref.overlay.hidden = true;
    document.documentElement.classList.remove("ss-lock");
    ref.trigger.setAttribute("aria-expanded", "false");
    const back =
      state.last &&
      document.contains(state.last) &&
      state.last !== document.body
        ? state.last
        : ref.trigger;
    back.focus({ preventScroll: true });
  }
  const toggleClear = () => {
    ref.clear.hidden = !ref.input.value;
  };

  function applyLabels() {
    const L = ui();
    ref.trigger.setAttribute("aria-label", L.aria);
    $(".ss-label", ref.trigger).textContent = L.label;
    ref.input.placeholder = L.placeholder;
    ref.input.setAttribute("aria-label", L.aria);
    ref.modal.setAttribute("aria-label", L.aria);
    ref.clear.setAttribute("aria-label", L.clear);
    ref.esc.setAttribute("aria-label", L.close);
    $(".f-nav", ref.modal).textContent = L.fNav;
    $(".f-sel", ref.modal).textContent = L.fSel;
    $(".f-esc", ref.modal).textContent = L.fEsc;
  }

  const SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  const CSS = `
.ss-trigger{display:inline-flex;align-items:center;gap:.55rem;height:36px;min-width:176px;margin-right:.35rem;padding:0 .7rem 0 .8rem;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:rgba(255,255,255,.86);font:500 .86rem/1 "Inter",sans-serif;cursor:pointer;transition:background .2s,border-color .2s,color .2s}
.ss-trigger svg,.ss-head svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.ss-label{flex:1;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.85}
.ss-kbd{font:600 .68rem/1 "Inter",sans-serif;padding:.22rem .38rem;border-radius:6px;border:1px solid currentColor;opacity:.6}
.ss-trigger:hover,.ss-trigger[aria-expanded="true"]{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.5);color:#fff}
.site-header.glass .ss-trigger{border-color:var(--border-color);background:var(--bg-secondary);color:var(--text-secondary)}
.site-header.glass .ss-trigger:hover,.site-header.glass .ss-trigger[aria-expanded="true"]{border-color:var(--primary);color:var(--primary)}
@media (max-width:1100px){
  .ss-trigger,.site-header.glass .ss-trigger{min-width:34px;width:34px;height:34px;padding:0;margin-right:0;justify-content:center;border-color:transparent;background:transparent}
  .ss-label,.ss-kbd{display:none}
  .ss-trigger:hover,.ss-trigger[aria-expanded="true"]{background:transparent;color:#fff}
  .site-header.glass .ss-trigger:hover,.site-header.glass .ss-trigger[aria-expanded="true"]{color:var(--primary)}
}
@media (max-width:480px){.nav-right{gap:.4rem}.nav-actions{gap:.1rem}.nav-actions .icon-btn{min-width:32px}}
@media (hover:none){.ss-kbd{display:none}}

html.ss-lock{overflow:hidden}
.ss-overlay{position:fixed;inset:0;z-index:3000;display:flex;align-items:flex-start;justify-content:center;padding:min(9vh,5rem) 1rem 1rem;background:rgba(2,6,23,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:ss-fade .15s ease-out}
.ss-overlay[hidden]{display:none}
.ss-modal{width:min(680px,100%);max-height:min(80vh,720px);max-height:min(80dvh,720px);display:flex;flex-direction:column;background:var(--card-bg,#fff);color:var(--text-primary,#0f172a);border:1px solid var(--border-color,#e2e8f0);border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.45);overflow:hidden;animation:ss-pop .18s ease-out;font-family:"Inter",sans-serif}
.ss-head{display:flex;align-items:center;gap:.7rem;padding:.8rem 1rem;border-bottom:1px solid var(--border-color,#e2e8f0);color:var(--text-secondary,#475569)}
.ss-head:focus-within{border-bottom-color:var(--primary,#4f46e5)}
.ss-input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:var(--text-primary,#0f172a);font:500 1.05rem "Inter",sans-serif;padding:.35rem 0;-webkit-appearance:none;appearance:none}
.ss-input:focus-visible{outline:0}
.ss-input::-webkit-search-cancel-button{display:none}
.ss-input::placeholder{color:var(--text-tertiary,#94a3b8)}
.ss-ib{border:1px solid var(--border-color,#e2e8f0);background:var(--bg-secondary,#f8fafc);color:var(--text-secondary,#475569);border-radius:8px;padding:.3rem .55rem;font:600 .74rem "Inter",sans-serif;cursor:pointer}
.ss-ib:hover{border-color:var(--primary,#4f46e5);color:var(--primary,#4f46e5)}
.ss-ib[hidden]{display:none}
.ss-body{flex:1;min-height:120px;overflow-y:auto;overscroll-behavior:contain;padding:.6rem .7rem 1rem}
.ss-body ul{list-style:none;margin:0;padding:0}
.ss-group{display:flex;align-items:center;justify-content:space-between;padding:.9rem .5rem .45rem;font:700 .72rem/1 "Poppins",sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--text-tertiary,#94a3b8)}
.ss-link{background:none;border:0;color:var(--primary,#4f46e5);font:600 .75rem "Inter",sans-serif;cursor:pointer;text-transform:none;letter-spacing:0}
.ss-note{padding:.3rem .5rem .8rem;font-size:.9rem;color:var(--text-secondary,#475569)}
.ss-answer{margin:.2rem 0 .3rem;padding:1rem 1.1rem;border-radius:14px;border:1px solid rgba(99,102,241,.3);background:linear-gradient(135deg,rgba(99,102,241,.1),rgba(124,58,237,.07))}
.ss-answer-label{font:700 .74rem/1 "Poppins",sans-serif;letter-spacing:.06em;color:var(--primary,#4f46e5);margin-bottom:.55rem}
.ss-answer-text{font-size:.97rem;line-height:1.6;color:var(--text-primary,#0f172a);margin:0}
.ss-dim{color:var(--text-secondary,#475569);font-size:.85em}
.ss-tags{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.7rem}
.ss-ctas{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.85rem}
.ss-cta{border:0;border-radius:10px;padding:.5rem .95rem;font:600 .84rem "Inter",sans-serif;cursor:pointer;color:#fff;background:linear-gradient(135deg,var(--primary,#4f46e5),var(--secondary,#7c3aed))}
.ss-cta.alt{color:var(--primary,#4f46e5);background:transparent;border:1px solid var(--primary,#4f46e5)}
.ss-item{display:flex;align-items:flex-start;gap:.8rem;padding:.65rem .7rem;border-radius:12px;border:1px solid transparent;cursor:pointer}
.ss-item:hover{background:var(--bg-secondary,#f8fafc)}
.ss-item[aria-selected="true"]{background:var(--bg-secondary,#f8fafc);border-color:var(--primary,#4f46e5)}
.ss-ico{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(99,102,241,.12);font-size:1rem}
.ss-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:.2rem}
.ss-t{font-weight:600;font-size:.95rem;color:var(--text-primary,#0f172a)}
.ss-s{font-size:.84rem;line-height:1.5;color:var(--text-secondary,#475569);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ss-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;margin-top:.15rem}
.ss-badge{font:700 .66rem/1 "Inter",sans-serif;letter-spacing:.05em;padding:.24rem .5rem;border-radius:6px;color:var(--primary,#4f46e5);background:rgba(99,102,241,.12)}
.ss-tag{font-size:.72rem;font-weight:500;padding:.18rem .5rem;border-radius:6px;background:var(--bg-secondary,#f8fafc);border:1px solid var(--border-color,#e2e8f0);color:var(--text-secondary,#475569)}
.ss-go{flex:none;align-self:center;color:var(--text-tertiary,#94a3b8);font-size:.9rem}
.ss-chips{display:flex;flex-wrap:wrap;gap:.45rem;padding:0 .5rem .2rem}
.ss-chip{border:1px solid var(--border-color,#e2e8f0);background:var(--bg-secondary,#f8fafc);color:var(--text-primary,#0f172a);border-radius:999px;padding:.35rem .8rem;font:500 .82rem "Inter",sans-serif;cursor:pointer}
.ss-chip:hover{background:var(--primary,#4f46e5);border-color:var(--primary,#4f46e5);color:#fff}
.ss-modal mark{background:rgba(99,102,241,.25);color:inherit;border-radius:3px;padding:0 .12em}
.ss-foot{display:flex;justify-content:flex-end;gap:1rem;padding:.55rem 1rem;border-top:1px solid var(--border-color,#e2e8f0);background:var(--bg-secondary,#f8fafc);font-size:.75rem;color:var(--text-tertiary,#94a3b8)}
.ss-foot kbd{font:600 .68rem "Inter",sans-serif;padding:.15rem .35rem;margin-right:.2rem;border:1px solid var(--border-color,#e2e8f0);border-radius:5px;background:var(--card-bg,#fff)}
.ss-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.ss-target{scroll-margin-top:120px}
.ss-flash{animation:ss-flash 1.8s ease-out}
@keyframes ss-fade{from{opacity:0}to{opacity:1}}
@keyframes ss-pop{from{opacity:0;transform:translateY(-8px) scale(.98)}to{opacity:1;transform:none}}
@keyframes ss-flash{0%{box-shadow:0 0 0 0 rgba(99,102,241,0)}15%{box-shadow:0 0 0 4px rgba(99,102,241,.55)}100%{box-shadow:0 0 0 0 rgba(99,102,241,0)}}
@media (max-width:600px){.ss-overlay{padding:.5rem}.ss-modal{max-height:calc(100dvh - 1rem)}}
@media (hover:none){.ss-foot{display:none}}`;

  function init() {
    const style = document.createElement("style");
    style.id = "ss-style";
    style.textContent = CSS;
    document.head.appendChild(style);

    const actions = $(".nav-actions") || $("nav .container") || document.body;
    const mac = /Mac|iPhone|iPad/i.test(
      navigator.platform || navigator.userAgent || "",
    );
    const t = document.createElement("button");
    t.type = "button";
    t.id = "ss-trigger";
    t.className = "ss-trigger";
    t.setAttribute("aria-haspopup", "dialog");
    t.setAttribute("aria-expanded", "false");
    t.setAttribute("aria-keyshortcuts", "Control+K Meta+K /");
    t.innerHTML = `${SVG}<span class="ss-label"></span><kbd class="ss-kbd" aria-hidden="true">${mac ? "⌘K" : "Ctrl K"}</kbd>`;
    actions.insertBefore(t, $("#a11y-toggle") || actions.firstChild);
    ref.trigger = t;

    const o = document.createElement("div");
    o.className = "ss-overlay";
    o.hidden = true;
    o.innerHTML = `<div class="ss-modal" role="dialog" aria-modal="true">
      <div class="ss-head">${SVG}
        <input class="ss-input" type="search" role="combobox" aria-expanded="true" aria-controls="ss-listbox" aria-autocomplete="list" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
        <button type="button" class="ss-ib ss-clear" hidden>×</button>
        <button type="button" class="ss-ib ss-esc">esc</button>
      </div>
      <div class="ss-sr" aria-live="polite"></div>
      <div class="ss-body"></div>
      <div class="ss-foot"><span><kbd>↑</kbd><kbd>↓</kbd><em class="f-nav"></em></span><span><kbd>↵</kbd><em class="f-sel"></em></span><span><kbd>esc</kbd><em class="f-esc"></em></span></div>
    </div>`;
    document.body.appendChild(o);
    Object.assign(ref, {
      overlay: o,
      modal: $(".ss-modal", o),
      input: $(".ss-input", o),
      clear: $(".ss-clear", o),
      esc: $(".ss-esc", o),
      body: $(".ss-body", o),
      count: $(".ss-sr", o),
    });
    applyLabels();

    t.addEventListener("click", () => (state.open ? close() : open()));
    ref.esc.addEventListener("click", close);
    ref.clear.addEventListener("click", () => {
      ref.input.value = "";
      toggleClear();
      render("");
      ref.input.focus();
    });
    ref.input.addEventListener(
      "input",
      debounce(() => {
        toggleClear();
        render(ref.input.value);
      }, 90),
    );
    o.addEventListener("click", (e) => {
      if (e.target === o) close();
    });
    ref.body.addEventListener("click", (e) => {
      const it = e.target.closest(".ss-item");
      if (it) return activate(state.items[+it.dataset.i]);
      const ch = e.target.closest("[data-q]");
      if (ch) {
        ref.input.value = ch.dataset.q;
        toggleClear();
        render(ch.dataset.q);
        ref.input.focus();
        return;
      }
      const cta = e.target.closest("[data-cta]");
      if (cta) {
        const c = state.ctas[+cta.dataset.cta];
        if (c) {
          saveRecent(ref.input.value);
          c.run();
        }
      }
    });
    o.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        move(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        move(-1);
      } else if (e.key === "Enter" && e.target === ref.input) {
        e.preventDefault();
        if (state.items[state.active]) activate(state.items[state.active]);
        else saveRecent(ref.input.value);
      } else if (e.key === "Tab") {
        const f = $$(
          'button,input,[tabindex]:not([tabindex="-1"])',
          ref.modal,
        ).filter(
          (el) => !el.disabled && !el.hidden && el.offsetParent !== null,
        );
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault();
          f[0].focus();
        }
      }
    });
    document.addEventListener("keydown", (e) => {
      const k = (e.key || "").toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === "k") {
        e.preventDefault();
        state.open ? close() : open();
      } else if (
        k === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !state.open
      ) {
        if (
          e.target.closest &&
          e.target.closest('input,textarea,select,[contenteditable="true"]')
        )
          return;
        e.preventDefault();
        open();
      }
    });
    new MutationObserver(() => {
      applyLabels();
      if (state.open) {
        docs = buildIndex();
        render(ref.input.value);
      }
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }

  init();
})();
