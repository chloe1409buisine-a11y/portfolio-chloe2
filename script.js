// Affiche automatiquement l'année actuelle
const annee = document.getElementById("annee");

if (annee) {
  annee.textContent = new Date().getFullYear();
}