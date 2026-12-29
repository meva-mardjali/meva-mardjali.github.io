/* =========================================================
   TES PROJETS — c'est ici que tu ajoutes tes travaux !
   ---------------------------------------------------------
   - image : chemin vers ton visuel (ex. "assets/projets/affiche.jpg")
             laisse "" tant que tu n'as pas l'image → un visuel provisoire s'affiche
   - video : (optionnel) chemin vers une vidéo .mp4 affichée dans la fenêtre agrandie
   - categorie : branding | social | print | web | video  (sert aux filtres)
   - large : true pour une carte qui prend 2 colonnes
   ========================================================= */
const PROJETS = [
  {
    titre: "Post réseaux sociaux : Willgold Paris",
    categorie: "communication",
    image: "assets/projets/willgold-post.jpg",
    position: "50% 62%",
    description: "Visuel réalisé pendant mon stage et publié sur les réseaux de la bijouterie pour mettre en avant son site internet, dans l'univers noir et or de la marque.",
  },
  {
    titre: "Affiche : 30 ans du BUT MMI",
    categorie: "graphisme",
    image: "assets/projets/affiche-30-ans-mmi.jpg",
    position: "50% 42%",
    description: "Photomontage pour les 30 ans du BUT MMI, avec trois contraintes : un ancrage nancéien, l'IUT et la filière. La statue de Stanislas devient un étudiant MMI dont la tête déborde de créativité. Projet pédagogique, certaines images proviennent de sources externes.",
  },
  {
    titre: "Gestion de compte : Nail Lab",
    categorie: "communication",
    image: "assets/projets/nail-lab-videos.jpg",
    position: "50% 0%",
    lien: "https://www.instagram.com/nail_labmm/",
    texteLien: "Voir le compte Instagram",
    videos: [
      "assets/projets/nail-lab-video-1.mp4",
      "assets/projets/nail-lab-video-2.mp4",
      "assets/projets/nail-lab-video-3.mp4",
    ],
    description: "Projet personnel : je gère Nail Lab, mon compte de prothésiste ongulaire ouvert fin novembre 2026. Je tourne, monte et publie moi-même des vidéos courtes au format vertical, dont la série « Crash Test » où je reproduis un design à partir d'une photo d'inspiration.",
  },
  {
    titre: "Wireframes : Campagne RSE Danone",
    categorie: "communication",
    image: "assets/projets/danone-wireframe-ordi.png",
    position: "50% 0%",
    galerie: [
      "assets/projets/danone-wireframe-ordi.png",
      "assets/projets/danone-wireframe-mobile.png",
    ],
    description: "En gestion de projet, nous devions améliorer une campagne RSE de Danone, avec cette problématique : « Comment Danone peut-elle améliorer la communication sur ses engagements environnementaux à travers une campagne numérique interactive et éducative ? ». Pour y répondre, j'ai conçu avec un membre de mon équipe les wireframes ordinateur et mobile : chiffres clés, calculateur carbone, quiz à badge, fiches produits et témoignages d'éleveurs.",
  },
  {
    titre: "Motion design : Cap sur le diplôme",
    categorie: "audiovisuel",
    image: "assets/projets/cap-sur-le-diplome.jpg",
    video: "assets/projets/cap-sur-le-diplome.mp4",
    description: "SAE 303 en binôme : visualiser des données sur le BUT MMI, à partir d'un dossier fourni par nos professeurs dont nous avons retenu les chiffres clés. J'ai réalisé ce motion design sur Illustrator et After Effects. La montgolfière en chapeau de diplômé représente la progression vers le diplôme, et les étudiants qui tombent de la nacelle sont ceux qui abandonnent. Sur 100 étudiants, 76 % passent la première année et 59 % arrivent au bout.",
  },
  {
    titre: "Affiche animée : La Princesse et la Grenouille",
    categorie: "audiovisuel",
    image: "assets/projets/princesse-grenouille.jpg",
    video: "assets/projets/princesse-grenouille.mp4",
    position: "50% 20%",
    description: "Affiche de cinéma minimaliste et animée. Au premier regard, on voit le bayou vu du dessus, avec ses marécages et ses nénuphars. En regardant mieux, les formes de l'eau sombre dessinent Tiana en train d'embrasser la grenouille. Une luciole, clin d'œil à Ray, vient renforcer l'ambiance du bayou.",
  },
  {
    titre: "Infographie : Reefs in Danger",
    categorie: "graphisme",
    image: "assets/projets/reefs-in-danger.jpg",
    position: "50% 0%",
    description: "Infographie en anglais (1re année) sur la préservation des récifs coralliens. D'un côté, on voit le récif en bonne santé, plein de couleurs et de vie. De l'autre, le récif malade, décoloré, entouré des causes qui l'abîment : la pollution, la surpêche et le tourisme.",
  },
  {
    titre: "Logo : Nail Lab",
    categorie: "graphisme",
    image: "assets/projets/nail-lab-carte.png",
    galerie: ["assets/projets/nail-lab-logo.png"],
    description: "Projet personnel : le logo de Nail Lab, mon compte de prothésiste ongulaire ouvert fin novembre 2026. Les lettres N et L aux formes arrondies s'associent à une fleur d'hibiscus, déclinée sur trois fonds roses.",
  },
  {
    titre: "Jeu vidéo : Petite Pieuvre",
    categorie: "web",
    image: "assets/projets/petite-pieuvre.jpg",
    lien: "https://gd.games/games/50458680-0d65-4ec5-9f09-ea26ad5af8b8",
    texteLien: "Jouer au jeu",
    description: "Jeu de plateforme créé sur GDevelop à partir d'un tutoriel de cours, que j'ai revisité à ma manière : univers sous-marin, personnage de petite pieuvre qui nage et lance des jets d'encre.",
  },
  {
    titre: "Data visualisation SVG : L'escalier du BUT",
    categorie: "web",
    image: "assets/projets/sae303-svg.jpg",
    lien: "projets/sae303-svg/index.html",
    texteLien: "Voir la visualisation",
    description: "SAE 303 en binôme, version hybride. Nous avons d'abord traduit les données sur le BUT MMI en SVG et JavaScript, codés à la main, puis réalisé à partir des mêmes données la version créative : le motion design « Cap sur le diplôme ». J'ai réalisé une partie des SVG : un chapeau de diplômé dessiné une seule fois, puis répété par le code selon les effectifs (1 chapeau = 1 étudiant) et empilé sur les marches, du BUT1 au diplôme. Au survol, les chapeaux de ceux qui décrochent deviennent gris.",
  },
];

// Ordre d'affichage des catégories
const NOMS_CATEGORIES = {
  graphisme: "Graphisme",
  communication: "Communication",
  web: "Développement web",
  audiovisuel: "Audiovisuel",
};

/* ========================================================= */

const placeholder = (texte) => `
  <div class="placeholder">
    <img src="assets/logo.svg" alt="" class="ph-logo">
    <span>${texte}</span>
  </div>`;

function carte(p, i) {
  return `
    <button class="work reveal" data-index="${i}">
      <div class="work-media">
        ${p.video ? `<span class="work-badge">▶ Animée</span>` : p.videos ? `<span class="work-badge">▶ ${p.videos.length} vidéos</span>` : ""}
        ${p.image ? `<img src="${p.image}" alt="${p.titre}" loading="lazy" style="object-position:${p.position || "center"}">` : placeholder("Visuel à venir")}
      </div>
      <div class="work-body">
        <p class="work-title">${p.titre}</p>
        <p class="work-desc">${p.resume || p.description}</p>
      </div>
    </button>`;
}

function afficherProjets() {
  const zone = document.getElementById("works");
  zone.innerHTML = Object.entries(NOMS_CATEGORIES).map(([cle, nom]) => {
    const liste = PROJETS.map((p, i) => [p, i]).filter(([p]) => p.categorie === cle);
    if (!liste.length) return "";
    return `
      <div class="works-group" data-cat="${cle}">
        <h3 class="group-title reveal">${nom}<span>${String(liste.length).padStart(2, "0")}</span></h3>
        <div class="works">${liste.map(([p, i]) => carte(p, i)).join("")}</div>
      </div>`;
  }).join("");
}

/* ---------- Filtres ---------- */
function initFiltres() {
  const boutons = document.querySelectorAll(".filter");
  boutons.forEach((btn) => {
    btn.addEventListener("click", () => {
      boutons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const f = btn.dataset.filter;
      document.querySelectorAll(".works-group").forEach((g) => {
        g.classList.toggle("is-hidden", f !== "all" && g.dataset.cat !== f);
      });
    });
  });
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lb = document.getElementById("lightbox");
  const media = document.getElementById("lb-media");
  const fermer = () => {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    media.innerHTML = "";
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const carte = e.target.closest(".work, .t-link");
    if (!carte) return;
    const p = carte.dataset.projet
      ? PROJETS.find((x) => x.titre === carte.dataset.projet)
      : PROJETS[carte.dataset.index];
    if (!p) return;
    media.classList.toggle("is-gallery", !!p.galerie);
    media.classList.toggle("is-videos", !!p.videos);
    media.innerHTML = p.videos
      ? p.videos.map((src) => `<video src="${src}" autoplay muted loop playsinline controls></video>`).join("")
      : p.galerie
      ? p.galerie.map((src) => `<img src="${src}" alt="${p.titre}">`).join("")
      : p.video
      ? `<video src="${p.video}" autoplay muted loop playsinline controls poster="${p.image || ""}"></video>`
      : p.image ? `<img src="${p.image}" alt="${p.titre}">` : placeholder("Visuel à venir");
    document.getElementById("lb-cat").textContent = NOMS_CATEGORIES[p.categorie] || p.categorie;
    document.getElementById("lb-title").textContent = p.titre;
    document.getElementById("lb-desc").textContent = p.description;
    const lien = document.getElementById("lb-link");
    lien.hidden = !p.lien;
    if (p.lien) { lien.href = p.lien; lien.textContent = (p.texteLien || "Voir le projet") + " ↗"; }
    media.scrollTop = 0;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });

  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.closest(".lb-close")) fermer();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && fermer());
}

/* ---------- Apparition au scroll + compteurs ---------- */
function initAnimations() {
  const compter = (el) => {
    const fin = +el.dataset.count, suffixe = el.dataset.suffix || "";
    const debut = performance.now();
    const tick = (t) => {
      const k = Math.min((t - debut) / 1200, 1);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))) + suffixe;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll("[data-count]").forEach(compter);
    return;
  }

  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      en.target.querySelectorAll("[data-count]").forEach(compter);
      obs.unobserve(en.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
    obs.observe(el);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
afficherProjets();
initFiltres();
initLightbox();
initAnimations();
