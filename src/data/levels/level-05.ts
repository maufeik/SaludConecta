import type { LevelModule } from '../../types/escape';

export const level05: LevelModule = {
  id: 'level-05',
  number: 5,
  center: 'Serveis Corporatius · Sistemes',
  title: 'Estabilitzar el Servidor',
  subtitle: 'Posa els 9 nodes en verd. Tocar un node inverteix el seu estat i el dels veïns.',
  storyTime: '07:45 h',
storySender: 'INCIDÈNCIA #05 · Nucli del Servidor',
storyBrief:
  'En reobrir les cues ordenades, els nodes entren en bucle: activar un mòdul desajusta els seus veïns. Estabilitza els 9 nodes alhora per frenar l’efecte dòmino.',
  rewardWord: 'EQUIP',
  learningTakeaway:
    'Els canvis locals sense coordinació provoquen efecte dòmino: modificar un torn o un circuit en un centre altera els serveis connectats. Estabilitzar la xarxa exigeix actuar en equip.',
  mechanic: {
    type: 'lights-out',
    size: 3,
    labels: [
      'HOSP A', 'TORNS', 'HOSP B',
      'XARXA', 'NUCLI', 'DADES',
      'CENTRE C', 'ACCÉS', 'RES. D',
    ],
    // Solució òptima verificada en 4 tocs: índexs 0, 2, 4 i 7 (en qualsevol ordre)
    initialState: [
      false, false, false,
      true, true, true,
      false, true, false,
    ],
    clue: 'Activa els 9 nodes del servidor en verd. Recorda que cada clic també canvia els nodes de dalt, baix, esquerra i dreta.',
    hint: 'Es pot resoldre en només 4 tocs: prova d’activar primer les dues cantonades superiors (HOSP A i HOSP B) i observa què queda al centre i a baix.',
  },
};