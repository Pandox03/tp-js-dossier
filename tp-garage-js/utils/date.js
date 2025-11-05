// Utilitaires pour les dates

/**
 * Vérifie si une date est expirée
 * @param {string} dateStr - Date au format YYYY-MM-DD
 * @returns {boolean} True si la date est passée
 */
export function isExpired(dateStr) {
  const date = new Date(dateStr);
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  return date < aujourdhui;
}

/**
 * Formate une date en format français
 * @param {Date} date - Date à formater
 * @returns {string} Date formatée
 */
export function formaterDate(date) {
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

