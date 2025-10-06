
import type { Page } from './types';

export const START_PAGE_ID = 'START';

export const GAME_DATA: Record<string, Page> = {
  [START_PAGE_ID]: {
    title: "Un Inizio... Legnoso!",
    text: "Sei Tarlino, una giovane termite dal cuore impavido e dall'appetito insaziabile. La Regina Termite ti ha convocato: 'Tarlino! Gli Umani usano il Legno in modi strani! Costruiscono... 'cose'! Vai e scopri i loro segreti. Ma attento, il mondo là fuori è pieno di... mobili economici!' La tua missione comica e surreale ha inizio!",
    asciiArt: `
<span class="text-stone-500">            .---.</span>
<span class="text-stone-500">           /     \\</span>
<span class="text-stone-600">          |Oo   o|</span>
<span class="text-amber-700">          |__ O __|</span>
<span class="text-amber-700">         /  '---'  \\</span>
<span class="text-amber-800">        / /'-----'\\ \\</span>
<span class="text-amber-800">       / /         \\ \\</span>
<span class="text-stone-600">      / /           \\ \\</span>
    `,
    questType: 'NONE',
    options: [
      { text: "Accetto la missione con coraggio!", nextPageId: 'BIVIO_1' },
    ],
  },
  'BIVIO_1': {
    title: "La Segheria Abbandonata",
    text: "Il tuo primo indizio ti porta in una vecchia segheria. L'aria odora di resina e segatura, un profumo delizioso! Davanti a te ci sono tre percorsi: un'enorme catasta di tronchi, un piccolo ufficio impolverato e un sentiero che si addentra nel bosco.",
    asciiArt: `
<span class="text-amber-900">      /\\</span>
<span class="text-amber-900">     /\\*\\</span>
<span class="text-amber-800">    /\\*\\*\\</span>
<span class="text-green-800">   /\\*\\*\\*\\      /\\</span>
<span class="text-green-800">  /\\*\\*\\*\\*\\    /\\*\\</span>
<span class="text-stone-700">      ||       /\\*\\*\\</span>
<span class="text-stone-700">      ||          ||</span>
    `,
    questType: 'NONE',
    options: [
      { text: "Ispeziono la catasta di tronchi. (Percorso principale)", nextPageId: 'QUEST_TRONCO', isMainQuest: true },
      { text: "Frugo nel piccolo ufficio. (Sfida!)", nextPageId: 'QUEST_GALLEGGIA', isSideQuest: true },
      { text: "Seguo il sentiero nel bosco. (Sfida!)", nextPageId: 'QUEST_CORTECCIA', isSideQuest: true },
    ],
  },
  'QUEST_TRONCO': {
    title: "L'Anima del Legno",
    text: "Studiando un tronco, noti che è la parte più massiccia dell'albero. Un vecchio manuale da falegname è aperto lì vicino. Chissà perché gli umani usano principalmente questa parte... La Regina vorrà saperlo!",
    asciiArt: `
<span class="text-amber-800">   /=================\\</span>
<span class="text-amber-900">  /===================\\</span>
<span class="text-stone-600"> |   ()   ()   ()    |</span>
<span class="text-amber-900">  \\===================/</span>
<span class="text-amber-800">   \\=================/</span>
    `,
    questType: 'MAIN',
    options: [
      { text: "Perché è la parte più facile da tagliare.", nextPageId: 'BIVIO_2', scoreChange: -1 },
      { text: "Perché è la parte più grande, uniforme e spessa.", nextPageId: 'BIVIO_2', scoreChange: 1 },
      { text: "Perché le radici sono troppo sporche.", nextPageId: 'BIVIO_2', scoreChange: -1 },
    ],
  },
  'QUEST_GALLEGGIA': {
    title: "Il Mistero del Legno Galleggiante",
    text: "Nell'ufficio, trovi una piccola vasca d'acqua usata per testare i modellini di navi. Butti un pezzetto di legno e... galleggia! È una magia? O c'è una spiegazione scientifica che un umano capirebbe?",
    asciiArt: `
<span class="text-blue-400">~~~~~~~~~~~~~~~~~~~~~~~</span>
<span class="text-blue-500">   ~~~~~</span><span class="text-amber-700">[_____]</span><span class="text-blue-500">~~~~~</span>
<span class="text-blue-600">~~~~~~~~~~~~~~~~~~~~~~~</span>
<span class="text-blue-500">   ~~~~~~~~~~~~~~~~</span>
    `,
    questType: 'SIDE',
    options: [
      { text: "Perché è più leggero dell'acqua.", nextPageId: 'BIVIO_1', scoreChange: 1 },
      { text: "Perché è idrorepellente.", nextPageId: 'BIVIO_1', scoreChange: -1 },
      { text: "Perché è spinto da piccoli spiriti dell'aria.", nextPageId: 'BIVIO_1', scoreChange: -1 },
    ],
  },
  'QUEST_CORTECCIA': {
    title: "La Corazza dell'Albero",
    text: "Nel bosco, vedi un albero con la corteccia tutta rovinata. Sembra quasi che indossi un'armatura! A cosa servirà mai questa parte ruvida che a voi termiti non piace per niente?",
    asciiArt: `
<span class="text-stone-500">       ' ' '</span>
<span class="text-stone-600">      ' ' ' '</span>
<span class="text-amber-900">       | | |</span>
<span class="text-amber-900">       | | |</span>
<span class="text-amber-900">       | | |</span>
<span class="text-amber-900">       | | |</span>
    `,
    questType: 'SIDE',
    options: [
      { text: "A non far scappare la linfa.", nextPageId: 'BIVIO_1', scoreChange: -1 },
      { text: "A proteggere l'albero da caldo, freddo e insetti.", nextPageId: 'BIVIO_1', scoreChange: 1 },
      { text: "A renderlo più bello per gli scoiattoli.", nextPageId: 'BIVIO_1', scoreChange: -1 },
    ],
  },
  'BIVIO_2': {
    title: "Dentro la Fabbrica di Mobili",
    text: "Seguendo il nastro trasportatore, finisci in una fabbrica di mobili. Il rumore è assordante! Vedi operai che assemblano strani oggetti. Ci sono tre reparti: uno per materiali 'misti', uno per il taglio di precisione e una pila di scarti.",
    asciiArt: `
<span class="text-gray-500">  |~|___________|~|</span>
<span class="text-gray-600">  | |___________| |</span>
<span class="text-gray-500">  | |           | |</span>
<span class="text-yellow-600"> /_A_\\         /_A_\\</span>
<span class="text-yellow-700"> |   |         |   |</span>
    `,
    questType: 'NONE',
    options: [
      { text: "Indago sui materiali misti. (Percorso principale)", nextPageId: 'QUEST_TRUCIOLARE', isMainQuest: true },
      { text: "Osservo il taglio di precisione. (Sfida!)", nextPageId: 'QUEST_MASSELLO', isSideQuest: true },
      { text: "Esamino la pila degli scarti. (Sfida!)", nextPageId: 'QUEST_DIFETTI', isSideQuest: true },
    ],
  },
  'QUEST_TRUCIOLARE': {
    title: "Il Frankenstein del Legno",
    text: "Vedi degli operai che mescolano segatura e colla, per poi pressare tutto e ricoprirlo con un foglio sottile che imita il legno vero. È un abominio! O forse... un'idea geniale per non sprecare nulla? La maggior parte dei mobili oggi è fatta così.",
    asciiArt: `
<span class="text-orange-300">   ::::::::::::</span>
<span class="text-amber-800"> /____________/|</span>
<span class="text-amber-800">|            | |</span>
<span class="text-amber-900">|   TRASH    | /</span>
<span class="text-amber-800">|____________|/</span>
    `,
    questType: 'MAIN',
    options: [
      { text: "Si chiama Compensato.", nextPageId: 'BIVIO_3', scoreChange: -1 },
      { text: "Questo è il famoso Legno Lamellare.", nextPageId: 'BIVIO_3', scoreChange: -1 },
      { text: "È il Truciolare!", nextPageId: 'BIVIO_3', scoreChange: 1 },
    ],
  },
   'QUEST_MASSELLO': {
    title: "Il Cuore Pregiato",
    text: "Qui tagliano delle assi bellissime, solide, direttamente dalla parte più interna e dura del tronco. Sembrano molto più buone e costose di quel mix di segatura e colla. Come si chiama questo legno 'puro'?",
    asciiArt: `
<span class="text-yellow-600">      +--------+</span>
<span class="text-yellow-700">     /        /|</span>
<span class="text-yellow-600">    +--------+ |</span>
<span class="text-yellow-700">    |        | +</span>
<span class="text-yellow-800">    |        |/</span>
<span class="text-yellow-700">    +--------+</span>
    `,
    questType: 'SIDE',
    options: [
      { text: "Legno Massello, ricavato dal durame.", nextPageId: 'BIVIO_2', scoreChange: 1 },
      { text: "Legno Fresco, ricavato dal cambio.", nextPageId: 'BIVIO_2', scoreChange: -1 },
      { text: "Legno Nobile, ricavato dalla corteccia.", nextPageId: 'BIVIO_2', scoreChange: -1 },
    ],
  },
  'QUEST_DIFETTI': {
    title: "Le Imperfezioni",
    text: "Tra gli scarti noti pezzi di legno pieni di buchi, crepe o strani distaccamenti interni. Un operaio sbuffa: 'Maledetta tarlatura!'. Ah! Parlano di te e dei tuoi cugini! Quale di questi NON è considerato un difetto del legno?",
    asciiArt: `
<span class="text-stone-700">    / ~~~~~~ \\</span>
<span class="text-stone-600">   |   o  o  () |</span>
<span class="text-stone-700">   |    /     |</span>
<span class="text-stone-600">    \\ ______ /</span>
    `,
    questType: 'SIDE',
    options: [
      { text: "I nodi.", nextPageId: 'BIVIO_2', scoreChange: -1 },
      { text: "La stagionatura.", nextPageId: 'BIVIO_2', scoreChange: 1 },
      { text: "La cipollatura.", nextPageId: 'BIVIO_2', scoreChange: -1 },
    ],
  },
  'BIVIO_3': {
    title: "L'Ufficio del Grande Capo",
    text: "Sei quasi alla fine! Ti intrufoli nell'ufficio del direttore della fabbrica. Sulla sua scrivania ci sono campioni di materiali usati per porte, tetti e mobili curvi. È la tua occasione per raccogliere le informazioni finali per la Regina!",
    asciiArt: `
<span class="text-gray-700">     .----------------.</span>
<span class="text-gray-600">    /                /|</span>
<span class="text-gray-700">   +----------------+ |</span>
<span class="text-gray-600">   | []             | |</span>
<span class="text-gray-700">   |                | O</span>
<span class="text-gray-600">   |________________|/</span>
    `,
    questType: 'NONE',
    options: [
      { text: "Analizzo il materiale per i tetti. (Percorso principale)", nextPageId: 'QUEST_LAMELLARE', isMainQuest: true },
      { text: "Esamino il campione per le porte. (Sfida!)", nextPageId: 'QUEST_TAMBURATO', isSideQuest: true },
      { text: "Studio il materiale per le forme curve. (Sfida!)", nextPageId: 'QUEST_COMPENSATO', isSideQuest: true },
    ]
  },
  'QUEST_LAMELLARE': {
      title: "Il Titano dei Tetti",
      text: "Prendi in mano un pezzo di legno pesantissimo. È fatto da tante assi incollate insieme per formare una trave spessa e incredibilmente resistente. Perfetto per i tetti degli edifici, ma anche molto costoso. Come si chiama questo colosso?",
      asciiArt: `
<span class="text-red-700">      /\\</span>
<span class="text-red-800">     /  \\</span>
<span class="text-amber-800">.---/----\\---.</span>
<span class="text-amber-700">|[] | [] | []|</span>
<span class="text-amber-800">'---'----'---'</span>
      `,
      questType: 'MAIN',
      options: [
          { text: "Multistrato.", nextPageId: 'END', scoreChange: -1 },
          { text: "Paniforte.", nextPageId: 'END', scoreChange: -1 },
          { text: "Legno Lamellare.", nextPageId: 'END', scoreChange: 1 },
      ]
  },
  'QUEST_TAMBURATO': {
      title: "Leggero come una Piuma",
      text: "Un campione è sorprendentemente leggero. Bussandoci sopra, senti che è quasi vuoto all'interno, con solo un po' di cartone. È economico e leggero, ma poco resistente. Ideale per le porte interne.",
      asciiArt: `
<span class="text-stone-400">.____________.</span>
<span class="text-stone-500">|            |</span>
<span class="text-stone-500">|            |</span>
<span class="text-stone-500">|      O     |</span>
<span class="text-stone-500">|            |</span>
<span class="text-stone-400">'------------'</span>
      `,
      questType: 'SIDE',
      options: [
          { text: "Tamburato.", nextPageId: 'BIVIO_3', scoreChange: 1 },
          { text: "Truciolare.", nextPageId: 'BIVIO_3', scoreChange: -1 },
          { text: "Medium Density.", nextPageId: 'BIVIO_3', scoreChange: -1 },
      ]
  },
  'QUEST_COMPENSATO': {
      title: "L'Arte della Curva",
      text: "Questo materiale è formato da 3 fogli sottili di legno incollati tra loro. È resistente ma anche flessibile, perfetto per creare mobili dalle forme sinuose. Un vero capolavoro di ingegneria legnosa!",
      asciiArt: `
<span class="text-orange-400">   )</span>
<span class="text-orange-500">  (</span>
<span class="text-orange-400"> ( )</span>
<span class="text-orange-500">  )</span>
<span class="text-orange-400"> (</span>
      `,
      questType: 'SIDE',
      options: [
          { text: "Multistrato.", nextPageId: 'BIVIO_3', scoreChange: -1 },
          { text: "Compensato.", nextPageId: 'BIVIO_3', scoreChange: 1 },
          { text: "Paniforte.", nextPageId: 'BIVIO_3', scoreChange: -1 },
      ]
  },
  'END': {
    title: "Ritorno Trionfale!",
    text: "Torni al formicaio, carico di informazioni e segatura. La Regina Termite è estasiata! 'Tarlino, sei il mio eroe! Ora sappiamo tutto sui segreti del Legno!'. La tua missione è compiuta. Hai dimostrato di essere la termite più astuta del regno!",
    asciiArt: `
<span class="text-yellow-400">    _._</span>
<span class="text-yellow-500">   '.'.'</span>
<span class="text-yellow-400">    | |</span>
<span class="text-yellow-500">  .'   '.</span>
<span class="text-amber-700">'._______.'</span>
    `,
    questType: 'NONE',
    options: [
      { text: "Rigioca e dimostra di nuovo la tua astuzia!", nextPageId: 'START' },
    ],
  },
};

export const LANGUAGES = [
    "English", "Spanish", "French", "German", "Chinese", 
    "Japanese", "Russian", "Portuguese", "Arabic", "Hindi"
];
