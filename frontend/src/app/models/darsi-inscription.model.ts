export type InscriptionMode = 'new' | 'renewal';
export type InscriptionType = 'enfant' | 'adulte';

export interface DarsiInscriptionPayload {
  mode: InscriptionMode;
  type: InscriptionType;
  childUserId?: number | null;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  dateNaissance?: string;
  prenomParent?: string;
  ville?: string;
  matiere?: string;
  classeId: number;
  scheduleId?: number | null;
  niveauNom?: string;
  remarque?: string;
}

export interface DarsiInscriptionContext {
  parent: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    dateOfBirth?: string;
  };
  children: DarsiChildContext[];
}

export interface DarsiChildContext {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  classeId?: number;
  classe?: { id: number; name: string; description?: string };
  childProfile?: { arabicLevel?: string };
}

export interface DarsiClasseOption {
  id: number;
  name: string;
  description?: string;
  color?: string;
  capacity?: number;
  isActive?: boolean;
  placesRestantes?: number | null;
  complet?: boolean;
  schedules?: {
    id: number;
    day: string;
    startHour: string;
    endHour: string;
    description?: string;
  }[];
  categories?: { id?: number; name?: string }[];
}
