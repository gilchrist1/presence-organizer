export interface Session {
  id: string;
  nom: string;
  date: string;
  lieu: string;
  mode: 'présentiel' | 'distanciel' | 'hybride';
  inscrits: number;
  présents: number;
  assiduité: number;
  statut: 'terminée' | 'en cours' | 'planifiée';
}

export interface Formulaire {
  id: string;
  titre: string;
  description: string;
  statut: 'Publié' | 'Brouillon';
  réponses: number;
  créé: string;
}

export interface Participant {
  id: string;
  nom: string;
  prénom: string;
  email: string;
  statut: 'présent' | 'absent' | 'En attente' | 'Confirmé' | 'Timeout';
  checkIns: number;
  dernièreVue: string;
  position?: string;
}

export interface StatCard {
  titre: string;
  valeur: string | number;
  variation?: string;
  icon?: string;
}