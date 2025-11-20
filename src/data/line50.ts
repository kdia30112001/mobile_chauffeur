export const line50Data = {
  lineNumber: '50',
  sections: [
    { 
      id: 1, 
      name: 'Section 1: PETERSEN - Colobane', 
      departure: 'PETERSEN',
      arrival: 'Colobane',
      fare: 100 
    },
    { 
      id: 2, 
      name: 'Section 2: PETERSEN - Croisement Cambérène', 
      departure: 'PETERSEN',
      arrival: 'Croisement Cambérène',
      fare: 150 
    },
    { 
      id: 3, 
      name: 'Section 3: PETERSEN - Boumtou Pikine', 
      departure: 'PETERSEN',
      arrival: 'Boumtou Pikine',
      fare: 200 
    },
    { 
      id: 4, 
      name: 'Section 4: PETERSEN - Croisement Taly Diallo', 
      departure: 'PETERSEN',
      arrival: 'Croisement Taly Diallo',
      fare: 250 
    },
    { 
      id: 5, 
      name: 'Section 5: PETERSEN - Taly Boukhonk', 
      departure: 'PETERSEN',
      arrival: 'Taly Boukhonk',
      fare: 300 
    },
    { 
      id: 6, 
      name: 'Section 6: PETERSEN - Malika', 
      departure: 'PETERSEN',
      arrival: 'Malika',
      fare: 350 
    },
    { 
      id: 7, 
      name: 'Section 7: PETERSEN - Rond point Mandoumbe', 
      departure: 'PETERSEN',
      arrival: 'Rond point Mandoumbe',
      fare: 400 
    },
    { 
      id: 8, 
      name: 'Section 8: PETERSEN - APIX', 
      departure: 'PETERSEN',
      arrival: 'APIX',
      fare: 450 
    },
  ],
  stops: [
    'PETERSEN',
    'Colobane',
    'Croisement Cambérène',
    'Boumtou Pikine',
    'Croisement Taly Diallo',
    'Taly Boukhonk',
    'Malika',
    'Rond point Mandoumbe',
    'APIX'
  ],
  returnStops: [
    'APIX',
    'Rond point Mandoumbe',
    'Malika',
    'Taly Boukhonk',
    'Croisement Taly Diallo',
    'Boumtou Pikine',
    'Croisement Cambérène',
    'Colobane',
    'PETERSEN'
  ]
};

export type TripStatus = 
  | 'waiting' // En attente
  | 'ready' // Prêt à partir
  | 'confirmed' // Confirmé par le régulateur
  | 'in-progress' // En cours
  | 'delayed' // Retardé
  | 'completed' // Terminé
  | 'cancelled'; // Annulé

export interface Trip {
  id: string;
  line: string;
  bus: string;
  driver: string;
  receiver?: string;
  departure: string;
  arrival: string;
  scheduledTime: string;
  actualDepartureTime?: string;
  status: TripStatus;
  currentStop?: string;
  nextStop?: string;
  gpsEnabled: boolean;
  location?: { lat: number; lng: number };
}
