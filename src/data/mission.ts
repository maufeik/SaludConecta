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
    '07:00 h · ALERTA CRÍTICA: Durant el torn de nit s’ha aplicat un canvi local sense autorització a SaludGest 3.0. El sistema ha entrat en bloqueig de seguretat i els 4 centres han quedat aïllats.',
    'Tens 60 minuts abans del canvi de torn de les 08:00 h per rastrejar l’origen del bloqueig, reconnectar la xarxa i signar el protocol oficial que reactiva els serveis.',
  ],
  howItWorks: [
    'Cada sala està bloquejada: resol el repte actiu per obtenir la paraula clau i obrir el següent tram de la crisi.',
    'Llegeix el missatge d’alerta de cada hora per entendre què ha fallat i aplicar la regla operativa.',
    'Al tram final (07:55 h) hauràs d’encaixar totes les claus i descartar males pràctiques abans de les 08:00 h.',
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