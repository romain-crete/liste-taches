// Ma liste de tâches — app.js (fiche 4)

// ===== DONNÉES =====
const taches = [
  {
    id: 1,
    texte: "Faire les courses",
    terminee: false,
    date: Date.now() - 3000,
  },
  {
    id: 2,
    texte: "Réviser JavaScript",
    terminee: true,
    date: Date.now() - 2000,
  },
  {
    id: 3,
    texte: "Ranger le bureau",
    terminee: false,
    date: Date.now() - 1000,
  },
];

// ===== ÉLÉMENTS DE LA PAGE =====
const liste = document.querySelector(".liste-taches");
const compteur = document.querySelector(".compteur");

// ===== FONCTIONS =====

// Crée le <li> d'une tâche (sans l'ajouter à la page) et le renvoie
function creerElementTache(tache) {
  const li = document.createElement("li");
  li.classList.add("tache");
  li.dataset.id = tache.id;
  if (tache.terminee) {
    li.classList.add("done");
  }

  const span = document.createElement("span");
  span.classList.add("tache-texte");
  span.textContent = tache.texte;

  const btnSupprimer = document.createElement("button");
  btnSupprimer.classList.add("btn-supprimer");
  btnSupprimer.textContent = "Supprimer";
  btnSupprimer.setAttribute("aria-label", "Supprimer : " + tache.texte);
  btnSupprimer.addEventListener("click", () => {
    supprimerTache(tache.id);
  });

  li.append(span, btnSupprimer);

  return li;
}

// Vide la liste, puis crée un <li> pour chaque tâche du tableau
function afficherTaches() {
  liste.replaceChildren();
  taches.forEach((tache) => {
    liste.append(creerElementTache(tache));
  });
  mettreAJourCompteur();
}

// Retire une tâche du tableau grâce à son identifiant, puis réaffiche
function supprimerTache(id) {
  const index = taches.findIndex((tache) => tache.id === id);
  if (index !== -1) {
    taches.splice(index, 1);
  }
  afficherTaches();
}

// Calcule le compteur à partir des données (pas à partir de la page)
function mettreAJourCompteur() {
  const terminees = taches.filter((tache) => tache.terminee).length;
  const enCours = taches.length - terminees;
  compteur.textContent = `${terminees} terminée(s), ${enCours} en cours`;
}

// ===== DÉMARRAGE =====
afficherTaches();
