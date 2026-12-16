import type { LevelModule } from '../types/escape';
import { level01 } from './levels/level-01';
import { level02 } from './levels/level-02';
import { level03 } from './levels/level-03';
import { level04 } from './levels/level-04';
import { level05 } from './levels/level-05';
import { level06 } from './levels/level-06';

export const MISSION_META = {
  course: 'SaludConecta S.A. · Mòdul formatiu interactiu',
  title: 'Missió: Xarxa Connectada',
  targetGroup: 'Personal dels 4 centres i Serveis Corporatius (realització individual)',
  duration: '45–60 min',
  smartObjective:
    'En finalitzar aquest mòdul interactiu individual (45–60 min), el treballador serà capaç d’aplicar els 5 criteris de coordinació de SaludConecta (canal oficial, xarxa, validació, priorització i treball en equip) resolent 6 reptes pràctics i completant el protocol final sense errors.',
  introParagraphs: [
    'La xarxa interna de SaludConecta ha patit diversos bloquejos entre l’Hospital A, l’Hospital B, el Centre C i la Residència D.',
    'Supera cada minijoc per desbloquejar la paraula clau del repte i reactivar el protocol compartit.',
  ],
  howItWorks: [
    'Cada repte és un minijoc curt pensat per jugar des del mòbil de manera individual.',
    'En superar-lo, desbloqueges una paraula clau i la regla operativa real.',
    'Al Repte 6 aplicaràs totes les claus per validar el protocol final.',
  ],
};

export const LEVELS: LevelModule[] = [
  level01,
  level02,
  level03,
  level04,
  level05,
  level06,
];