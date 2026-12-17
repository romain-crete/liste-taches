// Ma liste de tâches — app.js

// 1. Sélectionner le titre et changer son texte
const titrePrincipal = document.querySelector("h1");
titrePrincipal.textContent = "Mes tâches du jour ";

// 2. Sélectionner toutes les tâches (une NodeList)
const taches = document.querySelectorAll(".tache");
console.log(`Nombre de tâches : ${taches.length}`);

// 3. Le compteur
const compteur = document.querySelector(".compteur");

//  4 et 5. Ajouter une puce devant chaque tâche, puis afficher son texte
taches.forEach((t) => {
  t.textContent = "📌 " + t.textContent;
  console.log("Tâche : ", t.textContent);
});

// 6. Marquer la première tâche comme terminée
const premiereTache = document.querySelector(".tache");
premiereTache.classList.add("done");
premiereTache.dataset.status = "done";

// 7. Compter les tâches terminées et en cours grâce à data-status
let tachesTerminees = 0;
let tachesEnCours = 0;

for (const tache of taches) {
  if (tache.dataset.status === "done") {
    tachesTerminees += 1;
  } else {
    tachesEnCours += 1;
  }
}

compteur.textContent = `Tâches : ${tachesTerminees} terminée(s), ${tachesEnCours} en cours`;
