import { CARS } from "./data/cars.js";
import {
  afficherToutesLesVoitures,
  afficherVoiture,
  ajouterVoiture,
  modifierVoiture,
  supprimerVoiture,
  trouverVoitureParId
} from "./services/carService.js";
import readline from "readline";

// Interface en ligne de commande
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// État global du garage
let garage = [...CARS];

/**
 * Affiche le menu principal
 */
function afficherMenu() {
  console.log("\nGESTION DU GARAGE");
  console.log("1. Afficher toutes les voitures");
  console.log("2. Afficher une voiture par ID");
  console.log("3. Ajouter une voiture");
  console.log("4. Modifier une voiture");
  console.log("5. Supprimer une voiture");
  console.log("6. Quitter");
}

/**
 * Pose une question et retourne la réponse
 */
function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

/**
 * Traite le choix de l'utilisateur
 */
async function traiterChoix(choix) {
  switch (choix) {
    case "1":
      afficherToutesLesVoitures(garage);
      break;

    case "2":
      const idRecherche = await question("Entrez l'ID de la voiture : ");
      const voiture = trouverVoitureParId(garage, parseInt(idRecherche));
      afficherVoiture(voiture);
      break;

    case "3":
      console.log("\nAjout d'une nouvelle voiture:");
      const nouvelleVoiture = {
        marque: await question("Marque : "),
        modele: await question("Modèle : "),
        annee: parseInt(await question("Année : ")) || new Date().getFullYear(),
        couleur: await question("Couleur : "),
        kilometrage: parseInt(await question("Kilométrage : ")) || 0,
        prix: parseFloat(await question("Prix (€) : ")) || 0,
        disponibilite: true
      };
      garage = ajouterVoiture(garage, nouvelleVoiture);
      break;

    case "4":
      const idModif = await question("Entrez l'ID de la voiture à modifier : ");
      const voitureExistante = trouverVoitureParId(garage, parseInt(idModif));
      
      if (!voitureExistante) {
        console.log(`\nVoiture avec l'ID ${idModif} introuvable.\n`);
        break;
      }
      
      console.log("\nModification (laissez vide pour garder la valeur):");
      afficherVoiture(voitureExistante);
      
      const modifications = {};
      const nouvelleMarque = await question(`Marque [${voitureExistante.marque}] : `);
      if (nouvelleMarque) modifications.marque = nouvelleMarque;
      
      const nouveauModele = await question(`Modèle [${voitureExistante.modele}] : `);
      if (nouveauModele) modifications.modele = nouveauModele;
      
      const nouvelleAnnee = await question(`Année [${voitureExistante.annee}] : `);
      if (nouvelleAnnee) modifications.annee = parseInt(nouvelleAnnee);
      
      const nouvelleCouleur = await question(`Couleur [${voitureExistante.couleur}] : `);
      if (nouvelleCouleur) modifications.couleur = nouvelleCouleur;
      
      const nouveauKilometrage = await question(`Kilométrage [${voitureExistante.kilometrage}] : `);
      if (nouveauKilometrage) modifications.kilometrage = parseInt(nouveauKilometrage);
      
      const nouveauPrix = await question(`Prix [${voitureExistante.prix}] : `);
      if (nouveauPrix) modifications.prix = parseFloat(nouveauPrix);
      
      const nouvelleDisponibilite = await question(`Disponible (oui/non) [${voitureExistante.disponibilite ? "oui" : "non"}] : `);
      if (nouvelleDisponibilite) {
        modifications.disponibilite = nouvelleDisponibilite.toLowerCase() === "oui";
      }
      
      garage = modifierVoiture(garage, parseInt(idModif), modifications);
      break;

    case "5":
      const idSuppr = await question("Entrez l'ID de la voiture à supprimer : ");
      const confirmation = await question(`Supprimer la voiture ID ${idSuppr} ? (oui/non): `);
      if (confirmation.toLowerCase() === "oui") {
        garage = supprimerVoiture(garage, parseInt(idSuppr));
      } else {
        console.log("\nSuppression annulée.\n");
      }
      break;

    case "6":
      console.log("\nAu revoir.\n");
      rl.close();
      process.exit(0);
      break;

    default:
      console.log("\nChoix invalide.\n");
  }
}

/**
 * Boucle principale du programme
 */
async function main() {
  console.log("\nGestion de garage");
  
  while (true) {
    afficherMenu();
    const choix = await question("\nChoix: ");
    await traiterChoix(choix);
    
    if (choix !== "6") {
      await question("Appuyez sur Entrée...");
    }
  }
}

main().catch((error) => {
  console.error("Erreur:", error);
  rl.close();
  process.exit(1);
});

