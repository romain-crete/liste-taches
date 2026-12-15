const titrePrincipal = document.querySelector("h1");
titrePrincipal.textContent = "Mes tâches du jour ";

const taches = document.querySelectorAll(".tache");
console.log(`Nombres de taches : ${taches.length}`);

const compteur = document.querySelector(".compteur");
compteur.textContent = `${taches.length} tâches en cours`;

taches.forEach((f) => {
  f.textContent = "📌 " + f.textContent;
  console.log("Tâche : ", f.textContent);
});
