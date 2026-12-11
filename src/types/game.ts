export type GameStage =
  | 'TITLE'
  | 'STEP1_CATCH'
  | 'STEP2_PLANT'
  | 'STEP3_SPROUT'
  | 'STEP4_BLOOM'
  | 'VICTORY';

export type FallingItemType = 'sunflower_seed' | 'soil' | 'sunshine' | 'water';

export type VocabKey =
  | 'sunflower_seed'
  | 'soil'
  | 'sunflower'
  | 'sprout'
  | 'come_out'
  | 'grow_into'
  | 'bloom';

export interface VocabItem {
  key: VocabKey;
  word: string;
  ipa: string;
  zh: string;
  partOfSpeech: string;
  example: string;
  exampleZh: string;
  colorHex: string;
}

export const VOCABULARY_LIST: VocabItem[] = [
  {
    key: 'sunflower_seed',
    word: 'sunflower seed',
    ipa: '/ˈsʌnflaʊər siːd/',
    zh: '向日葵种子',
    partOfSpeech: 'noun phrase',
    example: 'Put the sunflower seed in the soil.',
    exampleZh: '把向日葵种子放进土壤里。',
    colorHex: '#b45309',
  },
  {
    key: 'soil',
    word: 'soil',
    ipa: '/sɔɪl/',
    zh: '土壤；泥土',
    partOfSpeech: 'noun',
    example: 'Plants need rich soil to grow.',
    exampleZh: '植物需要肥沃的土壤来生长。',
    colorHex: '#78350f',
  },
  {
    key: 'sprout',
    word: 'sprout',
    ipa: '/spraʊt/',
    zh: '嫩芽；发芽',
    partOfSpeech: 'noun / verb',
    example: 'A little green sprout comes out!',
    exampleZh: '一颗小小的绿芽冒出来了！',
    colorHex: '#15803d',
  },
  {
    key: 'come_out',
    word: 'come out',
    ipa: '/kʌm aʊt/',
    zh: '长出来；冒出',
    partOfSpeech: 'verb phrase',
    example: 'Sunflower sprout, come out!',
    exampleZh: '向日葵嫩芽，快长出来吧！',
    colorHex: '#047857',
  },
  {
    key: 'grow_into',
    word: 'grow into',
    ipa: '/ɡrəʊ ˈɪntuː/',
    zh: '长成；变成',
    partOfSpeech: 'verb phrase',
    example: 'It grows into a tall sunflower.',
    exampleZh: '它长成了一株高大的向日葵。',
    colorHex: '#0f766e',
  },
  {
    key: 'sunflower',
    word: 'sunflower',
    ipa: '/ˈsʌnflaʊər/',
    zh: '向日葵',
    partOfSpeech: 'noun',
    example: 'The yellow sunflower faces the sun.',
    exampleZh: '金黄色的向日葵面向太阳。',
    colorHex: '#d97706',
  },
  {
    key: 'bloom',
    word: 'bloom',
    ipa: '/bluːm/',
    zh: '开花；绽放',
    partOfSpeech: 'verb / noun',
    example: 'Watch the sunflower bloom!',
    exampleZh: '看那朵向日葵绽放吧！',
    colorHex: '#ca8a04',
  },
];

export const STEP1_QUOTAS: Record<FallingItemType, number> = {
  sunflower_seed: 5,
  soil: 3,
  sunshine: 1,
  water: 2,
};

export interface ItemMeta {
  type: FallingItemType;
  label: string;
  zh: string;
  ipa: string;
  speechText: string;
  accentBg: string;
  accentText: string;
}

export const FALLING_ITEM_META: Record<FallingItemType, ItemMeta> = {
  sunflower_seed: {
    type: 'sunflower_seed',
    label: 'sunflower seed',
    zh: '向日葵种子',
    ipa: '/ˈsʌnflaʊər siːd/',
    speechText: 'sunflower seed',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-900',
  },
  soil: {
    type: 'soil',
    label: 'soil',
    zh: '土壤',
    ipa: '/sɔɪl/',
    speechText: 'soil',
    accentBg: 'bg-stone-100',
    accentText: 'text-stone-900',
  },
  sunshine: {
    type: 'sunshine',
    label: 'sunshine',
    zh: '阳光',
    ipa: '/ˈsʌnʃaɪn/',
    speechText: 'sunshine',
    accentBg: 'bg-yellow-50',
    accentText: 'text-yellow-900',
  },
  water: {
    type: 'water',
    label: 'water',
    zh: '水',
    ipa: '/ˈwɔːtər/',
    speechText: 'water',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-900',
  },
};

export interface ReadPromptData {
  id: string;
  title: string;
  speakText: string;
  highlightWords: string[];
  ipa?: string;
  zhHint: string;
  visualType: FallingItemType | 'plant_seed' | 'sprout' | 'grow_into' | 'bloom';
  stepLabel: string;
  expectedMatches: string[];
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  score: number;
  wordsRead: number;
  micVerifiedCount: number;
  durationSec: number;
  stars: 1 | 2 | 3;
  dateIso: string;
  isDemo?: boolean;
}

export const GARDEN_BACKDROP_SRC = '/src/assets/images/garden_meadow_backdrop_1797006421999.jpg';
export const SUNFLOWER_MASCOT_SRC = '/src/assets/images/sunflower_mascot_pot_1797006421274.jpg';
