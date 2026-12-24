import { ScenarioData, ScenarioId } from './types';

export const SCENARIOS: Record<ScenarioId, ScenarioData> = {
  congo: {
    id: 'congo',
    name: 'Congo & Katanga Basin',
    subtitle: 'Central Africa • Extractive Rail vs. Indigenous Polities',
    startYear: 1885,
    endYear: 1909,
    maxEpochs: 12,
    initialTreasury: 145,
    initialDiplomacy: 4,
    initialSovereignty: 62,
    initialUnrest: 22,
    demandTargets: { rubber: 40, copper: 35, palm_oil: 30 },
    historicalContext:
      'Following the 1884–85 Berlin Conference, straight-line colonial borders bisected the Kongo, Kuba, and Luba polities while railways were engineered strictly to funnel rubber, copper, and palm oil to Atlantic export ports.',
    topography: [
      {
        kind: 'landmass',
        points: [
          [190, 40], [1140, 40], [1160, 720], [270, 720], [240, 560],
          [210, 430], [165, 340], [185, 220], [160, 110]
        ]
      },
      {
        kind: 'river',
        label: 'Congo River',
        points: [[205, 375], [320, 345], [470, 260], [640, 210], [820, 250], [890, 410], [925, 575]]
      },
      {
        kind: 'river',
        label: 'Kasai River',
        points: [[360, 360], [510, 420], [665, 470], [740, 585]]
      },
      {
        kind: 'jungle',
        label: 'Equatorial Basin',
        points: [[410, 160], [760, 145], [820, 320], [640, 375], [420, 315]]
      },
      {
        kind: 'mountain',
        label: 'Katanga Plateau',
        points: [[790, 470], [980, 455], [1035, 625], [835, 650]]
      },
      {
        kind: 'lake',
        label: 'Lake Tanganyika',
        points: [[1020, 290], [1062, 340], [1072, 485], [1035, 515], [1008, 415]]
      }
    ],
    indigenousRegions: [
      {
        id: 'kongo',
        name: 'Kongo Kingdom',
        color: 0xc9964c,
        points: [[195, 330], [385, 325], [420, 465], [310, 540], [215, 470]],
        labelX: 295,
        labelY: 432
      },
      {
        id: 'kuba',
        name: 'Kuba Federation',
        color: 0x73915a,
        points: [[430, 335], [665, 325], [705, 455], [520, 485], [425, 425]],
        labelX: 505,
        labelY: 360
      },
      {
        id: 'luba',
        name: 'Luba & Lunda Polities',
        color: 0xb8734b,
        points: [[670, 440], [970, 430], [1010, 645], [725, 655], [655, 540]],
        labelX: 830,
        labelY: 472
      },
      {
        id: 'mangbetu',
        name: 'Upper Basin Chiefdoms',
        color: 0x5c8582,
        points: [[465, 115], [860, 120], [895, 295], [645, 305], [440, 260]],
        labelX: 685,
        labelY: 162
      }
    ],
    colonialBorders: [
      {
        id: 'berlin_north',
        label: 'Berlin Meridian 4°N',
        powers: 'Free State / French Congo',
        color: 0x9e2f28,
        points: [[195, 265], [470, 145], [960, 145]],
        contested: true,
        treatyLocked: false
      },
      {
        id: 'berlin_south',
        label: 'Katanga Partition Line',
        powers: 'Free State / British Rhodesia',
        color: 0x3b4d7a,
        points: [[245, 520], [740, 520], [820, 650], [1050, 650]],
        contested: true,
        treatyLocked: false
      }
    ],
    rivals: [
      {
        id: 'freestate',
        name: 'Congo Free State',
        sphere: 'Central Basin Concession',
        pressure: 55,
        rivalryWith: 'British Rhodesia',
        treatySigned: false,
        color: '#9e2f28'
      },
      {
        id: 'france_congo',
        name: 'French Equatorial',
        sphere: 'Northern Ubangi Frontier',
        pressure: 35,
        rivalryWith: 'Congo Free State',
        treatySigned: false,
        color: '#3b5c8c'
      },
      {
        id: 'britain_rhodesia',
        name: 'British South Africa Co.',
        sphere: 'Southern Katanga Copperbelt',
        pressure: 42,
        rivalryWith: 'Congo Free State',
        treatySigned: false,
        color: '#8c5328'
      }
    ],
    nodes: [
      {
        id: 'matadi',
        name: 'Matadi Port',
        polity: 'Atlantic Estuary',
        kind: 'port',
        resource: 'none',
        terrain: 'coast',
        x: 225,
        y: 380,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 10,
        description: 'Primary Atlantic export port receiving rail freight from the interior basin.'
      },
      {
        id: 'brazza',
        name: 'Loango Port',
        polity: 'Northern Coast',
        kind: 'port',
        resource: 'none',
        terrain: 'coast',
        x: 205,
        y: 235,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 10,
        description: 'Rival coastal outlet competing for northern forest rubber and palm exports.'
      },
      {
        id: 'mayombe',
        name: 'Mayombe Groves',
        polity: 'Kongo Kingdom',
        kind: 'palm_oil',
        resource: 'palm_oil',
        terrain: 'river',
        x: 345,
        y: 345,
        reserves: 100,
        baseOutput: 24,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 15,
        description: 'Rich lower-basin palm oil groves vital for European industrial lubricants.'
      },
      {
        id: 'mbanza',
        name: 'Mbanza Kongo',
        polity: 'Kongo Kingdom',
        kind: 'city',
        resource: 'none',
        terrain: 'plains',
        x: 335,
        y: 485,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 20,
        description: 'Historic regional capital divided by artificial colonial border lines.'
      },
      {
        id: 'equateur',
        name: 'Equateur Forest',
        polity: 'Upper Basin Chiefdoms',
        kind: 'rubber',
        resource: 'rubber',
        terrain: 'jungle',
        x: 565,
        y: 215,
        reserves: 100,
        baseOutput: 28,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 20,
        description: 'Dense wild rubber vines targeted by high European industrial quotas.'
      },
      {
        id: 'mushenge',
        name: 'Mushenge',
        polity: 'Kuba Federation',
        kind: 'city',
        resource: 'none',
        terrain: 'river',
        x: 565,
        y: 410,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 25,
        description: 'Centralized Kuba capital renowned for trade guilds and political resilience.'
      },
      {
        id: 'stanleyville',
        name: 'Upper Lualaba',
        polity: 'Upper Basin Chiefdoms',
        kind: 'rubber',
        resource: 'rubber',
        terrain: 'jungle',
        x: 800,
        y: 235,
        reserves: 100,
        baseOutput: 26,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 25,
        description: 'Deep interior rubber frontier costly to connect yet abundant in reserves.'
      },
      {
        id: 'katanga',
        name: 'Katanga Mines',
        polity: 'Luba & Lunda Polities',
        kind: 'mine_copper',
        resource: 'copper',
        terrain: 'highlands',
        x: 910,
        y: 555,
        reserves: 100,
        baseOutput: 34,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 35,
        description: 'Highland copper deposits coveted by rival European industrial syndicates.'
      },
      {
        id: 'bunkeya',
        name: 'Bunkeya Bastion',
        polity: 'Luba & Lunda Polities',
        kind: 'fort',
        resource: 'none',
        terrain: 'highlands',
        x: 755,
        y: 565,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: true,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 45,
        description: 'Fortified highland stronghold guarding the southern copper trade routes.'
      }
    ],
    edges: [
      { id: 'e1', from: 'mayombe', to: 'matadi', terrain: 'river', network: 'extractive', flowResource: 'palm_oil', costExtractive: 25, costLocal: 25 },
      { id: 'e2', from: 'equateur', to: 'brazza', terrain: 'jungle', network: 'none', flowResource: 'rubber', costExtractive: 42, costLocal: 38 },
      { id: 'e3', from: 'equateur', to: 'mayombe', terrain: 'jungle', network: 'none', flowResource: 'rubber', costExtractive: 36, costLocal: 34 },
      { id: 'e4', from: 'mbanza', to: 'mayombe', terrain: 'plains', network: 'local', flowResource: 'none', costExtractive: 24, costLocal: 22 },
      { id: 'e5', from: 'mbanza', to: 'mushenge', terrain: 'river', network: 'none', flowResource: 'none', costExtractive: 32, costLocal: 28 },
      { id: 'e6', from: 'mushenge', to: 'equateur', terrain: 'jungle', network: 'none', flowResource: 'rubber', costExtractive: 34, costLocal: 30 },
      { id: 'e7', from: 'stanleyville', to: 'equateur', terrain: 'jungle', network: 'none', flowResource: 'rubber', costExtractive: 38, costLocal: 34 },
      { id: 'e8', from: 'katanga', to: 'bunkeya', terrain: 'highlands', network: 'none', flowResource: 'copper', costExtractive: 34, costLocal: 30 },
      { id: 'e9', from: 'bunkeya', to: 'mushenge', terrain: 'plains', network: 'none', flowResource: 'copper', costExtractive: 35, costLocal: 30 },
      { id: 'e10', from: 'katanga', to: 'stanleyville', terrain: 'highlands', network: 'none', flowResource: 'copper', costExtractive: 44, costLocal: 40 }
    ]
  },

  ethiopia: {
    id: 'ethiopia',
    name: 'Ethiopia & Adwa Highlands',
    subtitle: 'Horn of Africa • Highland Military Resistance & Arms Diplomacy',
    startYear: 1885,
    endYear: 1909,
    maxEpochs: 12,
    initialTreasury: 135,
    initialDiplomacy: 5,
    initialSovereignty: 74,
    initialUnrest: 14,
    demandTargets: { rubber: 20, copper: 28, palm_oil: 26 },
    historicalContext:
      'Encircled by Italian, British, and French coastal enclaves along the Red Sea, Ethiopia combined highland topography, unified domestic networks, and arms diplomacy via Djibouti to win the decisive Battle of Adwa (1896).',
    topography: [
      {
        kind: 'landmass',
        points: [
          [110, 60], [660, 60], [740, 175], [885, 290], [1085, 315],
          [1060, 560], [875, 695], [140, 700]
        ]
      },
      {
        kind: 'mountain',
        label: 'Abyssinian Highlands',
        points: [[320, 165], [645, 175], [685, 480], [345, 520], [285, 320]]
      },
      {
        kind: 'river',
        label: 'Blue Nile (Abay)',
        points: [[415, 290], [360, 355], [270, 310], [175, 230]]
      },
      {
        kind: 'river',
        label: 'Awash River',
        points: [[515, 425], [625, 380], [725, 310]]
      },
      {
        kind: 'jungle',
        label: 'Kaffa Forest',
        points: [[245, 470], [440, 485], [420, 625], [225, 600]]
      }
    ],
    indigenousRegions: [
      {
        id: 'tigray',
        name: 'Tigray Highlands',
        color: 0xb8734b,
        points: [[410, 140], [640, 145], [655, 275], [435, 285]],
        labelX: 530,
        labelY: 215
      },
      {
        id: 'shewa',
        name: 'Shewa Imperial Core',
        color: 0xc9964c,
        points: [[370, 300], [635, 295], [655, 475], [385, 485]],
        labelX: 510,
        labelY: 390
      },
      {
        id: 'harar_reg',
        name: 'Harar & Somali Trade',
        color: 0x5c8582,
        points: [[655, 325], [965, 345], [930, 565], [660, 520]],
        labelX: 800,
        labelY: 440
      },
      {
        id: 'kaffa_reg',
        name: 'Kaffa & Southern Polities',
        color: 0x73915a,
        points: [[210, 445], [450, 465], [445, 650], [205, 635]],
        labelX: 325,
        labelY: 555
      }
    ],
    colonialBorders: [
      {
        id: 'eritrea_line',
        label: 'Treaty of Wuchale Frontier',
        powers: 'Italian Eritrea / Ethiopia',
        color: 0x9e2f28,
        points: [[485, 115], [655, 175], [785, 240]],
        contested: true,
        treatyLocked: false
      },
      {
        id: 'somali_line',
        label: 'Coastal Partition Line',
        powers: 'British & Italian Somaliland',
        color: 0x3b4d7a,
        points: [[790, 315], [965, 385], [885, 610]],
        contested: true,
        treatyLocked: false
      }
    ],
    rivals: [
      {
        id: 'italy',
        name: 'Kingdom of Italy',
        sphere: 'Red Sea & Eritrean Coast',
        pressure: 62,
        rivalryWith: 'French Djibouti',
        treatySigned: false,
        color: '#9e2f28'
      },
      {
        id: 'france_djibouti',
        name: 'French Somaliland',
        sphere: 'Djibouti Rail & Arms Trade',
        pressure: 28,
        rivalryWith: 'Kingdom of Italy',
        treatySigned: false,
        color: '#3b5c8c'
      },
      {
        id: 'britain_aden',
        name: 'British Empire',
        sphere: 'Nile & Zeila Corridor',
        pressure: 38,
        rivalryWith: 'French Somaliland',
        treatySigned: false,
        color: '#8c5328'
      }
    ],
    nodes: [
      {
        id: 'massawa',
        name: 'Massawa Port',
        polity: 'Italian Enclave',
        kind: 'port',
        resource: 'none',
        terrain: 'coast',
        x: 685,
        y: 145,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 15,
        description: 'Red Sea colonial port serving as the staging ground for northern pressure.'
      },
      {
        id: 'djibouti',
        name: 'Djibouti Port',
        polity: 'French Enclave',
        kind: 'port',
        resource: 'none',
        terrain: 'coast',
        x: 825,
        y: 285,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 15,
        description: 'French Red Sea outlet enabling arms imports and diplomatic counterweight.'
      },
      {
        id: 'adwa',
        name: 'Adwa Bastion',
        polity: 'Tigray Highlands',
        kind: 'fort',
        resource: 'none',
        terrain: 'highlands',
        x: 540,
        y: 205,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: true,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 55,
        description: 'Steep highland ridges ideal for repelling invading colonial columns.'
      },
      {
        id: 'addis',
        name: 'Addis Ababa',
        polity: 'Shewa Imperial Core',
        kind: 'city',
        resource: 'none',
        terrain: 'highlands',
        x: 515,
        y: 410,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: true,
        unrestStrike: false,
        defenseBonus: 40,
        description: 'Modernizing imperial capital coordinating highland defense and diplomacy.'
      },
      {
        id: 'harar',
        name: 'Harar Crossroads',
        polity: 'Harar & Somali Trade',
        kind: 'city',
        resource: 'none',
        terrain: 'highlands',
        x: 720,
        y: 410,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 30,
        description: 'Historic caravan hub linking the Ethiopian plateau to Red Sea ports.'
      },
      {
        id: 'kaffa',
        name: 'Kaffa Groves',
        polity: 'Kaffa & Southern Polities',
        kind: 'palm_oil',
        resource: 'palm_oil',
        terrain: 'jungle',
        x: 335,
        y: 555,
        reserves: 100,
        baseOutput: 26,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 25,
        description: 'Fertile southern highland agricultural & oil-crop estates.'
      },
      {
        id: 'wollega',
        name: 'Wollega Mines',
        polity: 'Shewa Imperial Core',
        kind: 'mine_copper',
        resource: 'copper',
        terrain: 'highlands',
        x: 325,
        y: 350,
        reserves: 100,
        baseOutput: 28,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 30,
        description: 'Western plateau mineral deposits funding modernized arms purchases.'
      },
      {
        id: 'ogaden',
        name: 'Gondar Forest',
        polity: 'Tigray Highlands',
        kind: 'rubber',
        resource: 'rubber',
        terrain: 'river',
        x: 380,
        y: 225,
        reserves: 100,
        baseOutput: 22,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 25,
        description: 'Resin and gum-rubber woodlands along the upper Blue Nile tributaries.'
      }
    ],
    edges: [
      { id: 'et1', from: 'adwa', to: 'massawa', terrain: 'highlands', network: 'none', flowResource: 'none', costExtractive: 36, costLocal: 34 },
      { id: 'et2', from: 'addis', to: 'adwa', terrain: 'highlands', network: 'local', flowResource: 'none', costExtractive: 34, costLocal: 28 },
      { id: 'et3', from: 'addis', to: 'harar', terrain: 'highlands', network: 'local', flowResource: 'none', costExtractive: 32, costLocal: 26 },
      { id: 'et4', from: 'harar', to: 'djibouti', terrain: 'plains', network: 'none', flowResource: 'palm_oil', costExtractive: 28, costLocal: 26 },
      { id: 'et5', from: 'wollega', to: 'addis', terrain: 'highlands', network: 'none', flowResource: 'copper', costExtractive: 34, costLocal: 30 },
      { id: 'et6', from: 'kaffa', to: 'addis', terrain: 'jungle', network: 'none', flowResource: 'palm_oil', costExtractive: 32, costLocal: 28 },
      { id: 'et7', from: 'ogaden', to: 'adwa', terrain: 'river', network: 'none', flowResource: 'rubber', costExtractive: 28, costLocal: 26 },
      { id: 'et8', from: 'ogaden', to: 'wollega', terrain: 'river', network: 'none', flowResource: 'rubber', costExtractive: 28, costLocal: 24 }
    ]
  },

  siam: {
    id: 'siam',
    name: 'Siam & Mekong Basin',
    subtitle: 'Southeast Asia • Diplomatic Modernization & Buffer-Statecraft',
    startYear: 1885,
    endYear: 1909,
    maxEpochs: 12,
    initialTreasury: 155,
    initialDiplomacy: 6,
    initialSovereignty: 72,
    initialUnrest: 15,
    demandTargets: { rubber: 32, copper: 30, palm_oil: 34 },
    historicalContext:
      'Wedged between British Burma/Malaya and French Indochina, Siam preserved its independence by modernizing its ministries, building integrated domestic railways from Bangkok, and negotiating buffer-state treaties.',
    topography: [
      {
        kind: 'landmass',
        points: [
          [140, 50], [1040, 50], [1085, 360], [935, 540], [720, 480],
          [560, 445], [515, 695], [400, 695], [380, 470], [190, 390]
        ]
      },
      {
        kind: 'river',
        label: 'Chao Phraya',
        points: [[470, 150], [495, 275], [515, 420]]
      },
      {
        kind: 'river',
        label: 'Mekong River',
        points: [[630, 80], [760, 185], [840, 325], [895, 475]]
      },
      {
        kind: 'mountain',
        label: 'Tenasserim & Lanna Range',
        points: [[320, 110], [440, 130], [420, 375], [305, 345]]
      },
      {
        kind: 'jungle',
        label: 'Malay Isthmus',
        points: [[415, 495], [505, 505], [495, 670], [410, 660]]
      }
    ],
    indigenousRegions: [
      {
        id: 'lanna',
        name: 'Lanna Kingdom',
        color: 0x73915a,
        points: [[355, 100], [580, 105], [585, 250], [360, 255]],
        labelX: 470,
        labelY: 175
      },
      {
        id: 'chao_phraya',
        name: 'Siam Royal Core',
        color: 0xc9964c,
        points: [[385, 265], [645, 265], [640, 445], [395, 435]],
        labelX: 515,
        labelY: 350
      },
      {
        id: 'isan',
        name: 'Isan & Lao Tributaries',
        color: 0xb8734b,
        points: [[640, 165], [865, 175], [870, 375], [645, 365]],
        labelX: 750,
        labelY: 265
      },
      {
        id: 'malay',
        name: 'Southern Malay States',
        color: 0x5c8582,
        points: [[395, 465], [530, 475], [515, 680], [395, 675]],
        labelX: 460,
        labelY: 575
      }
    ],
    colonialBorders: [
      {
        id: 'burma_line',
        label: 'British Burma Sphere',
        powers: 'Britain / Siam',
        color: 0x8c5328,
        points: [[315, 95], [365, 260], [395, 455]],
        contested: true,
        treatyLocked: false
      },
      {
        id: 'mekong_line',
        label: 'Mekong River Sphere',
        powers: 'France / Siam',
        color: 0x3b5c8c,
        points: [[755, 110], [835, 275], [895, 465]],
        contested: true,
        treatyLocked: false
      }
    ],
    rivals: [
      {
        id: 'britain_burma',
        name: 'British Empire',
        sphere: 'Burma & Malay Straits',
        pressure: 48,
        rivalryWith: 'French Indochina',
        treatySigned: false,
        color: '#8c5328'
      },
      {
        id: 'france_indo',
        name: 'French Indochina',
        sphere: 'Mekong & Saigon Delta',
        pressure: 52,
        rivalryWith: 'British Empire',
        treatySigned: false,
        color: '#3b5c8c'
      }
    ],
    nodes: [
      {
        id: 'bangkok',
        name: 'Bangkok Capital',
        polity: 'Siam Royal Core',
        kind: 'city',
        resource: 'none',
        terrain: 'river',
        x: 520,
        y: 405,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: true,
        unrestStrike: false,
        defenseBonus: 35,
        description: 'Royal capital spearheading rail integration and treaty diplomacy.'
      },
      {
        id: 'rangoon',
        name: 'Rangoon Port',
        polity: 'British Burma',
        kind: 'port',
        resource: 'none',
        terrain: 'coast',
        x: 245,
        y: 325,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 15,
        description: 'British Indian Ocean port pulling timber and minerals westward.'
      },
      {
        id: 'saigon',
        name: 'Saigon Port',
        polity: 'French Indochina',
        kind: 'port',
        resource: 'none',
        terrain: 'coast',
        x: 920,
        y: 470,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 15,
        description: 'French colonial export hub at the mouth of the Mekong Delta.'
      },
      {
        id: 'chiangmai',
        name: 'Chiang Mai',
        polity: 'Lanna Kingdom',
        kind: 'palm_oil',
        resource: 'palm_oil',
        terrain: 'highlands',
        x: 470,
        y: 170,
        reserves: 100,
        baseOutput: 28,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 30,
        description: 'Northern teak, rice, and oil-crop center linked by river and mountain passes.'
      },
      {
        id: 'korat',
        name: 'Korat Bastion',
        polity: 'Isan & Lao Tributaries',
        kind: 'fort',
        resource: 'none',
        terrain: 'plains',
        x: 685,
        y: 315,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: true,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 40,
        description: 'Strategic eastern plateau garrison anchoring the Mekong frontier.'
      },
      {
        id: 'luang',
        name: 'Mekong Mines',
        polity: 'Isan & Lao Tributaries',
        kind: 'mine_copper',
        resource: 'copper',
        terrain: 'river',
        x: 775,
        y: 205,
        reserves: 100,
        baseOutput: 30,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 20,
        description: 'Tin and copper ore fields along the contested Mekong watershed.'
      },
      {
        id: 'phuket',
        name: 'Isthmus Rubber',
        polity: 'Southern Malay States',
        kind: 'rubber',
        resource: 'rubber',
        terrain: 'jungle',
        x: 455,
        y: 590,
        reserves: 100,
        baseOutput: 32,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 20,
        description: 'Southern tropical rubber and tin estates prized by British Malaya.'
      },
      {
        id: 'singapore_port',
        name: 'Penang Port',
        polity: 'British Straits',
        kind: 'port',
        resource: 'none',
        terrain: 'coast',
        x: 455,
        y: 685,
        reserves: 100,
        baseOutput: 0,
        quota: 'standard',
        fortified: false,
        modernized: false,
        unrestStrike: false,
        defenseBonus: 15,
        description: 'Straits export port shipping southern rubber and tin to Europe.'
      }
    ],
    edges: [
      { id: 's1', from: 'chiangmai', to: 'bangkok', terrain: 'river', network: 'local', flowResource: 'palm_oil', costExtractive: 30, costLocal: 26 },
      { id: 's2', from: 'chiangmai', to: 'rangoon', terrain: 'highlands', network: 'none', flowResource: 'palm_oil', costExtractive: 36, costLocal: 34 },
      { id: 's3', from: 'bangkok', to: 'korat', terrain: 'plains', network: 'none', flowResource: 'none', costExtractive: 26, costLocal: 24 },
      { id: 's4', from: 'luang', to: 'korat', terrain: 'river', network: 'none', flowResource: 'copper', costExtractive: 30, costLocal: 28 },
      { id: 's5', from: 'luang', to: 'saigon', terrain: 'river', network: 'none', flowResource: 'copper', costExtractive: 38, costLocal: 36 },
      { id: 's6', from: 'korat', to: 'saigon', terrain: 'plains', network: 'none', flowResource: 'none', costExtractive: 32, costLocal: 30 },
      { id: 's7', from: 'phuket', to: 'singapore_port', terrain: 'jungle', network: 'extractive', flowResource: 'rubber', costExtractive: 24, costLocal: 24 },
      { id: 's8', from: 'phuket', to: 'bangkok', terrain: 'jungle', network: 'none', flowResource: 'rubber', costExtractive: 34, costLocal: 30 }
    ]
  }
};
