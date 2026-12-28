const ns = "http://www.w3.org/2000/svg";

// Dessine une marche (un rectangle noir) avec deux lignes de texte dessus
function dessinerMarche(svg, x, y, largeur, hauteur, titre, chiffre) {
    const marche = document.createElementNS(ns, "rect");
    marche.setAttribute("x", x);
    marche.setAttribute("y", y);
    marche.setAttribute("width", largeur);
    marche.setAttribute("height", hauteur);
    marche.setAttribute("fill", "#222222");
    svg.appendChild(marche);

    const texte1 = document.createElementNS(ns, "text");
    texte1.setAttribute("x", x + 15);
    texte1.setAttribute("y", y + 35);
    texte1.setAttribute("class", "titre-marche");
    texte1.textContent = titre;
    svg.appendChild(texte1);

    const texte2 = document.createElementNS(ns, "text");
    texte2.setAttribute("x", x + 15);
    texte2.setAttribute("y", y + 60);
    texte2.setAttribute("class", "chiffre-marche");
    texte2.textContent = chiffre;
    svg.appendChild(texte2);
}

// Dessine un chapeau. Si sortant vaut true, il deviendra gris au survol.
function dessinerChapeau(svg, x, y, taille, sortant, numero) {
    const chapeau = document.createElementNS(ns, "use");
    chapeau.setAttribute("href", "#chapeau");
    chapeau.setAttribute("x", x);
    chapeau.setAttribute("y", y);
    chapeau.setAttribute("width", taille);
    chapeau.setAttribute("height", taille);
    if (sortant) {
        chapeau.classList.add("sortant");
        chapeau.style.transitionDelay = (numero * 0.03) + "s";
    }
    svg.appendChild(chapeau);
}

// Empile des chapeaux sur une marche, rangée par rangée, de bas en haut.
// Les derniers chapeaux (en haut de la pile) sont les sortants.
function empilerChapeaux(svg, xMarche, yMarche, nombre, sortants, parLigne, taille) {
    for (let i = 0; i < nombre; i++) {
        const x = xMarche + 10 + (i % parLigne) * taille;
        const y = yMarche - taille - Math.floor(i / parLigne) * taille;
        const estSortant = i >= nombre - sortants;
        dessinerChapeau(svg, x, y, taille, estSortant, i - (nombre - sortants));
    }
}

// Escalier d'une cohorte : 4 marches, 1 chapeau = 1 étudiant
function escalierCohorte(id, effectifs) {
    const svg = document.getElementById(id);
    svg.setAttribute("viewBox", "0 0 960 470");
    const noms = ["BUT1", "BUT2", "BUT3", "Diplômés"];

    for (let i = 0; i < 4; i++) {
        const x = i * 240;
        const y = 380 - i * 80;
        dessinerMarche(svg, x, y, 240, 470 - y, noms[i], effectifs[i] + " étudiants");

        // Ceux qui ne passent pas à la marche suivante deviendront gris
        let sortants = 0;
        if (i < 3) {
            sortants = effectifs[i] - effectifs[i + 1];
        }
        empilerChapeaux(svg, x, y, effectifs[i], sortants, 11, 20);
    }
}

// Escalier en pourcentages : la hauteur de la marche = le pourcentage
// 1 chapeau = 10 %, donc 10 chapeaux par marche
function escalierPourcent(id, noms, valeurs) {
    const svg = document.getElementById(id);
    svg.setAttribute("viewBox", "0 0 " + (noms.length * 160) + " 360");

    for (let i = 0; i < noms.length; i++) {
        const x = i * 160;
        const hauteur = valeurs[i] * 4;
        const y = 360 - hauteur;
        dessinerMarche(svg, x, y, 160, hauteur, noms[i], valeurs[i] + " %");

        // Les chapeaux qui manquent pour arriver à 100 % deviendront gris
        const sortants = 10 - Math.round(valeurs[i] / 10);
        empilerChapeaux(svg, x, y, 10, sortants, 5, 28);
    }
}

// 1. Les cohortes MMI : inscrits, présents en BUT2, présents en BUT3, diplômés
escalierCohorte("cohorte2021", [57, 42, 40, 38]);
escalierCohorte("cohorte2022", [52, 44, 41, 40]);
escalierCohorte("cohorte2023", [52, 41, 38, 37]);

// 2. Deux comparaisons (de la marche la plus basse à la plus haute)
escalierPourcent("abbt", ["Bac techno", "Bac général"], [70, 73]);
escalierPourcent("national", ["National", "IUT"], [63, 64]);

// 3. Les spécialités, rangées de la plus basse à la plus haute
escalierPourcent("specialites", ["INFO", "GEA", "TC", "IC", "MMI"], [53, 55, 55, 69, 71]);
