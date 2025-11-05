

/**
 * Affiche toutes les voitures
 * @param {Array} cars 
 */
export function afficherToutesLesVoitures(cars) {
  if (cars.length === 0) {
    console.log("\nAucune voiture dans le garage.\n");
    return;
  }
  
  console.log("\nListe des voitures:");
  cars.forEach(voiture => {
    const statut = voiture.disponibilite ? "Disponible" : "Vendu";
    console.log(`\nID: ${voiture.id}`);
    console.log(`Marque: ${voiture.marque}`);
    console.log(`Modèle: ${voiture.modele}`);
    console.log(`Année: ${voiture.annee}`);
    console.log(`Couleur: ${voiture.couleur}`);
    console.log(`Kilométrage: ${voiture.kilometrage} km`);
    console.log(`Prix: ${voiture.prix} €`);
    console.log(`Statut: ${statut}`);
  });
  console.log(`\nTotal: ${cars.length} voiture(s)\n`);
}

/**
 * Trouve une voiture par son ID
 * @param {Array} cars 
 * @param {number} id 
 * @returns {Object|null} 
 */
export function trouverVoitureParId(cars, id) {
  return cars.find(voiture => voiture.id === id) || null;
}

/**
 * Ajoute une nouvelle voiture
 * @param {Array} cars 
 * @param {Object} nouvelleVoiture 
 * @returns {Array} 
 */
export function ajouterVoiture(cars, nouvelleVoiture) {
  const nouvelId = cars.length > 0 
    ? Math.max(...cars.map(v => v.id)) + 1 
    : 1;
  
  const voitureComplete = {
    id: nouvelId,
    marque: nouvelleVoiture.marque || "Non spécifiée",
    modele: nouvelleVoiture.modele || "Non spécifié",
    annee: nouvelleVoiture.annee || new Date().getFullYear(),
    couleur: nouvelleVoiture.couleur || "Non spécifiée",
    kilometrage: nouvelleVoiture.kilometrage || 0,
    prix: nouvelleVoiture.prix || 0,
    disponibilite: nouvelleVoiture.disponibilite !== undefined 
      ? nouvelleVoiture.disponibilite 
      : true
  };
  
  console.log(`\nVoiture ajoutée (ID: ${nouvelId})\n`);
  return [...cars, voitureComplete];
}

/**
 * Modifie une voiture existante
 * @param {Array} cars 
 * @param {number} id 
 * @param {Object} modifications 
 * @returns {Array} 
 */
export function modifierVoiture(cars, id, modifications) {
  const index = cars.findIndex(v => v.id === id);
  
  if (index === -1) {
    console.log(`\nVoiture avec l'ID ${id} introuvable.\n`);
    return cars;
  }
  
  const voitureModifiee = {
    ...cars[index],
    ...modifications,
    id: cars[index].id
  };
  
  const nouvelleListe = [...cars];
  nouvelleListe[index] = voitureModifiee;
  
  console.log(`\nVoiture modifiée.\n`);
  return nouvelleListe;
}

/**
 * Supprime une voiture
 * @param {Array} cars 
 * @param {number} id 
 * @returns {Array} 
 */
export function supprimerVoiture(cars, id) {
  const index = cars.findIndex(v => v.id === id);
  
  if (index === -1) {
    console.log(`\nVoiture avec l'ID ${id} introuvable.\n`);
    return cars;
  }
  
  const voitureSupprimee = cars[index];
  const nouvelleListe = cars.filter(v => v.id !== id);
  
  console.log(`\nVoiture supprimée: ${voitureSupprimee.marque} ${voitureSupprimee.modele}\n`);
  return nouvelleListe;
}

/**
 * Affiche une voiture spécifique
 * @param {Object} voiture 
 */
export function afficherVoiture(voiture) {
  if (!voiture) {
    console.log("\nVoiture introuvable.\n");
    return;
  }
  
  const statut = voiture.disponibilite ? "Disponible" : "Vendu";
  console.log("\nDétails:");
  console.log(`ID: ${voiture.id}`);
  console.log(`Marque: ${voiture.marque}`);
  console.log(`Modèle: ${voiture.modele}`);
  console.log(`Année: ${voiture.annee}`);
  console.log(`Couleur: ${voiture.couleur}`);
  console.log(`Kilométrage: ${voiture.kilometrage} km`);
  console.log(`Prix: ${voiture.prix} €`);
  console.log(`Statut: ${statut}\n`);
}

