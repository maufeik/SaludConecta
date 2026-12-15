import type {
  ChallengeModule,
  DriveDocument,
  EmailItem,
  QuadrantNotice,
  SaludGestAlert,
} from '../types/escape';
import { reto01 } from './challenges/reto-01';

export const MISSION_META = {
  title: 'Missió: Xarxa Connectada',
  course: 'Pla de Formació SaludConecta S.A. — Coordinació i procediments de xarxa',
  targetGroup:
    'Equips multidisciplinars dels 4 centres (Hospital A, Hospital B, Centre C, Residència D) i Serveis Corporatius',
  duration: '45–60 minuts',
  smartObjective:
    'Al finalitzar la simulació (45–60 min), els equips aplicaran els criteris vigents d’autorització, registre a SaludGest 3.0, seguretat i traspàs d’informació de SaludConecta per resoldre 8 incidències reals de la xarxa sense errors crítics de rol ni de traçabilitat.',
  introParagraphs: [
    'Tant si veniu de l’Hospital A, de l’Hospital B, del Centre d’especialitats C, de la Residència D o dels Serveis Corporatius, avui sou una peça clau perquè tota la xarxa de SaludConecta S.A. funcioni amb seguretat, coordinació i qualitat.',
    'Això no és un curs convencional ni una classe teòrica: és un Escape Room Formatiu Digital dissenyat especialment per a vosaltres. Durant els pròxims 45–60 minuts, us posareu a prova treballant en equips mixtos resolent reptes inspirats en situacions reals del nostre dia a dia: canvis d’agenda, urgències, traspassos entre serveis, comunicació amb pacients i famílies, ús de SaludGest 3.0 i seguretat en els equips.',
  ],
  howItWorks: [
    'Treballeu en equip barrejat: sumeu les mirades de cada àmbit (clínic, assistencial, administratiu, operatiu i de suport) per superar els reptes plegats.',
    'Investigueu a l’escriptori: les respostes no s’endevinen; cal contrastar SaludGest 3.0, el Correu intern, les Carpetes compartides i els Quadrants.',
    'Apreneu sobre la marxa: en cada prova rebreu pistes escalonades i feedback immediat sobre els procediments comuns.',
    'Desbloquegeu la xarxa: cada repte resolt us donarà una paraula clau operativa per completar el protocol final de la missió.',
  ],
};

// A mesura que creïs reto-02.ts ... reto-08.ts, només els has d'importar i afegir aquí
export const CHALLENGES: ChallengeModule[] = [reto01];

/** Dades agregades de tots els reptes per pintar les apps de l'escriptori */
export const ALL_EMAILS: EmailItem[] = CHALLENGES.flatMap((c) => c.clues.emails ?? []);
export const ALL_DOCUMENTS: DriveDocument[] = CHALLENGES.flatMap((c) => c.clues.documents ?? []);
export const ALL_SALUDGEST_ALERTS: SaludGestAlert[] = CHALLENGES.flatMap(
  (c) => c.clues.saludGestAlerts ?? []
);
export const ALL_QUADRANT_NOTICES: QuadrantNotice[] = CHALLENGES.flatMap(
  (c) => c.clues.quadrantNotices ?? []
);