import type { ChallengeModule } from '../../types/escape';

export const reto01: ChallengeModule = {
  id: 'reto-01',
  number: 1,
  center: 'Centre C',
  title: 'Bloqueig de circuit a SaludGest 3.0',
  shortAlert: 'Ticket #SG-402 aturat: falta codi d’autorització vàlid',
  prompt:
    'Un canvi de circuit a SaludGest 3.0 entre el Centre C i l’Hospital A ha quedat bloquejat. Per desbloquejar-lo, haureu de creuar la informació de tres eines de l’escriptori i introduir el codi d’autorització vàlid.',
  quickLinks: [
    {
      app: 'saludgest',
      label: '1. Obrir SaludGest 3.0',
      detail: 'Llegeix el ticket #SG-402 per veure quins centres afecta.',
    },
    {
      app: 'drive',
      label: '2. Obrir Carpetes compartides',
      detail: 'Comprova a la versió vigent qui té competència per autoritzar-ho.',
    },
    {
      app: 'mail',
      label: '3. Obrir Correu intern',
      detail: 'Localitza el codi vàlid al correu de l’òrgan correcte.',
    },
  ],
  mechanic: {
    type: 'code',
    placeholder: 'Introdueix el codi (ex. XXX-000)',
    acceptedValues: ['DG-309'],
    trapFeedback: {
      'LOC-118':
        'Has fet servir el codi de la Direcció del Centre C. Comprova la versió vigent de la matriu d’autoritzacions: quan un canvi a SaludGest afecta criteris comuns entre dos centres (C i A), la direcció local no té competència per autoritzar-lo.',
    },
  },
  hints: [
    'Comprova a "Carpetes compartides" quina és la versió vigent del document d’autoritzacions: hi ha una còpia antiga que pot confondre.',
    'El canvi afecta tant el Centre C com l’Hospital A. Un cop sàpigues qui ha d’autoritzar un circuit compartit, busca el seu correu a la safata d’entrada.',
  ],
  rewardWord: 'AUTORITZACIÓ',
  feedbackSuccess:
    'Correcte! Quan un canvi a SaludGest modifica criteris comuns o compromisos entre centres, l’autorització correspon a Direcció General (un cop Sistemes valida la viabilitat tècnica). A més, el personal d’admissió com la Laura no pot alterar permisos del sistema pel seu compte ni aplicar documents obsolets.',
  feedbackError:
    'Aquest codi no és vàlid per a aquest circuit. Revisa el ticket #SG-402 a SaludGest, contrasta les versions del document a Carpetes compartides i comprova qui signa el correu correcte.',
  clues: {
    saludGestAlerts: [
      {
        id: 'sg-402',
        ticketCode: '#SG-402',
        center: 'Centre C',
        area: 'Admissió i Programació Compartida',
        reporter: 'Laura (Admissió C)',
        status: 'Bloquejat',
        summary:
          'Sol·licitud d’ajust en el flux d’autoritzacions d’asseguradores entre Centre C i Hospital A.',
        fields: [
          { label: 'Abast del canvi', value: 'Circuit compartit (Centre C -> Hospital A)' },
          { label: 'Viabilitat tècnica (Sistemes)', value: 'Validada (OK)' },
          {
            label: 'Permisos usuari Laura',
            value: 'Només gestió administrativa (sense edició de circuit)',
          },
          { label: 'Requisit pendent', value: 'Codi d’autorització de l’òrgan competent' },
        ],
      },
    ],
    documents: [
      {
        id: 'doc-auth-2024',
        folder: 'Autoritzacions',
        title: 'Matriu_Autoritzacions_Xarxa_v2024.pdf',
        version: 'v1.2 (2024)',
        updatedAt: '14/03/2024',
        statusLabel: 'Còpia local conservada',
        content:
          'PROCEDIMENT D’AUTORITZACIÓ D’EINES (VERSIÓ ANTERIOR A SALUDGEST 3.0)\n\n- Ajustos de programació i agendes: autoritzats directament per la Direcció del centre sol·licitant.\n- Nota: document previ a la implantació de SaludGest 3.0 (maig 2025).',
      },
      {
        id: 'doc-auth-2025',
        folder: 'Autoritzacions',
        title: 'Circuit_Autoritzacions_SaludGest3_VIGENT.pdf',
        version: 'v2.0 (Vigent)',
        updatedAt: '02/06/2025',
        statusLabel: 'Vigent',
        content:
          'CIRCUIT D’AUTORITZACIÓ DE CANVIS EN CIRCUITS COMPARTITS O SALUDGEST 3.0\n\n1. Preparació: el responsable del procés concreta la petició; Sistemes comprova la viabilitat tècnica i els serveis afectats valoren l’impacte operatiu.\n2. Autorització:\n   - Direcció del centre: únicament si l’efecte és exclusivament local.\n   - Direcció General: obligatòria si modifica criteris comuns, compromisos entre centres o recursos de la xarxa.\n3. Recordatori: la validació tècnica de Sistemes no substitueix l’autorització jeràrquica.',
      },
    ],
    emails: [
      {
        id: 'mail-r1-trap',
        from: 'Direcció Centre C',
        role: 'Direcció de centre',
        to: 'Laura (Admissió C)',
        subject: 'RE: Ajust agenda amb Hospital A (#SG-402)',
        date: 'Avui, 09:15',
        tag: 'Centre C',
        body: 'Hola Laura,\n\nPer agilitzar la feina d’avui, et passo el nostre codi d’autorització interna del centre (LOC-118) per si Sistemes ja us deixa obrir el canvi. Avisa’m si funciona.\n\nSalutacions,\nDirecció Centre C',
      },
      {
        id: 'mail-r1-valid',
        from: 'Direcció General',
        role: 'Serveis Corporatius',
        to: 'Responsables de procés / Sistemes',
        subject: 'Autorització canvis SaludGest 3.0 entre centres',
        date: 'Ahir, 17:40',
        tag: 'Corporatiu',
        body: 'Bon dia,\n\nRecordem que qualsevol modificació a SaludGest 3.0 amb impacte entre dos o més centres requereix validació corporativa. Per al bloc d’ajustos compartits d’aquesta setmana (un cop comprovada la viabilitat tècnica per Sistemes), el codi d’autorització actiu és: DG-309.\n\nAtentament,\nDirecció General — SaludConecta S.A.',
      },
    ],
  },
};