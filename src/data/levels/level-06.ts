import type { LevelModule } from '../../types/escape';

export const level06: LevelModule = {
  id: 'level-06',
  number: 6,
  center: 'Protocol Oficial · Avaluació',
  title: 'Reactivació del Protocol',
  subtitle: 'Completa les 5 regles oficials amb les paraules clau i descarta les 2 pràctiques trampa.',
  storyTime: '07:55 h',
storySender: 'ÚLTIMA PORTA · Reactivació General',
storyBrief:
  'Queden 5 minuts per al canvi de torn de les 08:00 h. El servidor exigeix signar el protocol oficial amb les 5 claus recuperades i purgar les pràctiques que van provocar el bloqueig.',
  rewardWord: 'ACTIU',
  learningTakeaway:
    'Has consolidat els 5 pilars operatius de SaludConecta: canal oficial, visió en xarxa, validació formal, criteri compartit i coordinació en equip, descartant la improvisació i els canals informals.',
  mechanic: {
    type: 'protocol',
    clue: 'Encaixa les 5 claus dels reptes anteriors al protocol oficial de SaludConecta. Compte: hi ha 2 fitxes trampa que no formen part del protocol.',
    hint: 'Descarta WHATSAPP (canal informal) i LOCAL (decisió aïllada). Les altres 5 fitxes són exactament les paraules clau dels reptes 1 al 5.',
    slots: [
      {
        id: 's1',
        before: '1. Tota incidència o canvi operatiu s’ha de comunicar sempre pel ',
        after: ' oficial, mai per missatgeria personal.',
        expectedChipId: 'CANAL',
        wrongFeedback: 'El punt 1 tracta sobre per on s’han d’enviar les comunicacions oficials.',
      },
      {
        id: 's2',
        before: '2. Els 4 centres operen com una única ',
        after: ' connectada on un tall en un node afecta la resta.',
        expectedChipId: 'XARXA',
        wrongFeedback: 'El punt 2 descriu la interconnexió entre els 4 centres.',
      },
      {
        id: 's3',
        before: '3. Abans d’aplicar canvis compartits a SaludGest 3.0, Direcció General revisa i ',
        after: ' la petició.',
        expectedChipId: 'VALIDA',
        wrongFeedback: 'El punt 3 necessita el verb d’autorització prèvia de Direcció General.',
      },
      {
        id: 's4',
        before: '4. Davant d’una incidència multiseu, s’aplica un ',
        after: ' unificat de prioritats entre centres i Sistemes.',
        expectedChipId: 'CRITERI',
        wrongFeedback: 'El punt 4 fa referència a l’estàndard compartit per prioritzar incidències.',
      },
      {
        id: 's5',
        before: '5. Per evitar l’efecte dòmino en torns i circuits, qualsevol ajust s’ha de coordinar en ',
        after: '.',
        expectedChipId: 'EQUIP',
        wrongFeedback: 'El punt 5 resumeix com cal actuar perquè un canvi local no desajusti els veïns.',
      },
    ],
    chips: [
      { id: 'XARXA', label: 'XARXA' },
      {
        id: 'WHATSAPP',
        label: 'WHATSAPP',
        trapFeedback:
          'WHATSAPP és una pràctica trampa: els grups informals generen versions contradictòries i trenquen la traçabilitat oficial.',
      },
      { id: 'VALIDA', label: 'VALIDA' },
      { id: 'EQUIP', label: 'EQUIP' },
      {
        id: 'LOCAL',
        label: 'LOCAL',
        trapFeedback:
          'LOCAL és una pràctica trampa: decidir de manera aïllada desajusta els circuits compartits dels altres centres.',
      },
      { id: 'CANAL', label: 'CANAL' },
      { id: 'CRITERI', label: 'CRITERI' },
    ],
  },
};