import type { LevelModule } from '../types/escape';
import { level01 } from './levels/level-01';
import { level02 } from './levels/level-02';
import { level03 } from './levels/level-03';
import { level04 } from './levels/level-04';

export const MISSION_META = {
  course: 'SaludConecta S.A. · Mòdul formatiu interactiu',
  title: 'Missió: Xarxa Connectada',
  targetGroup: 'Equips mixtos dels 4 centres i Serveis Corporatius',
  duration: '45–60 min',
  smartObjective:
    'Resoldre situacions reals de coordinació entre els 4 centres mitjançant reptes interactius breus per unificar criteris operatius i desbloquejar el protocol final.',
  introParagraphs: [
    'La xarxa interna de SaludConecta ha patit diversos bloquejos entre l’Hospital A, l’Hospital B, el Centre C i la Residència D.',
    'Supera cada minijoc per desbloquejar la paraula clau del repte i reactivar el protocol compartit.',
  ],
  howItWorks: [
    'Cada repte és un minijoc curt pensat per jugar des del mòbil.',
    'En superar-lo, desbloqueges una paraula clau i la regla operativa real.',
    'Completa tots els reptes per reactivar la xarxa.',
  ],
};

export const LEVELS: LevelModule[] = [level01, level02, level03, level04];