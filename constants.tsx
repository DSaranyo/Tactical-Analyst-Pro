
import { Player, Position, MatchContext } from './types';

export const DEFAULT_SQUAD: Player[] = [
  { id: '1', name: 'M. ter Stegen', position: Position.GK, tacticalSuitability: 10, currentForm: 8, fitness: 100, availability: true },
  { id: '2', name: 'Jules Koundé', position: Position.RB, tacticalSuitability: 9, currentForm: 9, fitness: 95, availability: true },
  { id: '3', name: 'Pau Cubarsí', position: Position.CB, tacticalSuitability: 10, currentForm: 9, fitness: 90, availability: true },
  { id: '4', name: 'Iñigo Martínez', position: Position.CB, tacticalSuitability: 8, currentForm: 8, fitness: 85, availability: true },
  { id: '5', name: 'Alejandro Balde', position: Position.LB, tacticalSuitability: 9, currentForm: 7, fitness: 100, availability: true },
  { id: '6', name: 'Marc Casadó', position: Position.CDM, tacticalSuitability: 10, currentForm: 9, fitness: 100, availability: true },
  { id: '7', name: 'Pedri González', position: Position.CM, tacticalSuitability: 10, currentForm: 10, fitness: 90, availability: true },
  { id: '8', name: 'Dani Olmo', position: Position.CM, tacticalSuitability: 10, currentForm: 9, fitness: 80, availability: true },
  { id: '9', name: 'Lamine Yamal', position: Position.RW, tacticalSuitability: 10, currentForm: 10, fitness: 95, availability: true },
  { id: '10', name: 'R. Lewandowski', position: Position.ST, tacticalSuitability: 9, currentForm: 9, fitness: 95, availability: true },
  { id: '11', name: 'Raphinha', position: Position.LW, tacticalSuitability: 10, currentForm: 10, fitness: 100, availability: true },
  { id: '12', name: 'Fermín López', position: Position.CM, tacticalSuitability: 9, currentForm: 8, fitness: 85, availability: true },
  { id: '13', name: 'F. De Jong', position: Position.CDM, tacticalSuitability: 9, currentForm: 7, fitness: 75, availability: true },
  { id: '14', name: 'Gavi', position: Position.CM, tacticalSuitability: 10, currentForm: 8, fitness: 65, availability: true },
  { id: '15', name: 'Ferran Torres', position: Position.ST, tacticalSuitability: 7, currentForm: 6, fitness: 90, availability: true }
];

export const INITIAL_MATCH_CONTEXT: MatchContext = {
  opponentName: 'Real Madrid',
  opponentStrength: 5,
  matchImportance: 5,
  preferredFormation: '4-3-3',
  tacticalStyle: 'High Pressing'
};

export const FORMATIONS = ['4-3-3', '4-2-3-1', '3-4-3'];
