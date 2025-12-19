
export enum Position {
  GK = 'GK',
  RB = 'RB',
  CB = 'CB',
  LB = 'LB',
  CDM = 'CDM',
  CM = 'CM',
  RW = 'RW',
  ST = 'ST',
  LW = 'LW',
  CAM = 'CAM'
}

export interface Player {
  id: string;
  name: string;
  position: Position;
  tacticalSuitability: number; // 0-10
  currentForm: number; // 0-10
  fitness: number; // 0-100
  availability: boolean;
}

export interface MatchContext {
  opponentName: string;
  opponentStrength: number; // 1-5
  matchImportance: number; // 1-5
  preferredFormation: string;
  tacticalStyle: string;
}

export interface AnalysisOutput {
  formationUsed: string;
  startingXI: { name: string; position: string }[];
  bench: { name: string; role: string }[];
  captain: string;
  captainJustification: string;
  tacticalExplanation: string;
  keyStrengths: string[];
  tacticalRisk: string;
}
