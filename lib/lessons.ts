import { ALPHABET, Letter } from './alphabet';
import {
  PRONOUNS_LESSON,
  MARKS_LESSON,
  FIRST_WORDS_LESSON,
  NUMBERS2_LESSON,
  LEVEL1_LESSONS,
  LEVEL2_LESSONS,
  reviewLesson,
} from './lessons-level1';
import { LIFE_LESSONS } from './lessons-life';

type Tri = { en: string; sv: string; ar: string };

export type Word = {
  id: string;
  ar: string;
  latin: string;
  en: string;
  sv: string;
  note?: Tri;
  /** Set for letter items so exercises can use the letter data. */
  letter?: Letter;
};

export type DialogueLine = { speaker: 'A' | 'B'; ar: string; latin: string; en: string; sv: string };

export type Lesson = {
  id: string;
  number: number;
  kind: 'phrases' | 'letters';
  minutes: number;
  title: Tri;
  objective: Tri;
  words: Word[];
  dialogue?: DialogueLine[];
};

const w = (id: string, ar: string, latin: string, en: string, sv: string, note?: Tri): Word => ({
  id,
  ar,
  latin,
  en,
  sv,
  note,
});

const GENDER_NOTE: Tri = {
  en: 'First form to a man, second to a woman.',
  sv: 'Första formen till en man, andra till en kvinna.',
  ar: 'الأولى للمذكّر والثانية للمؤنّث.',
};

const PHRASE_LESSONS: Lesson[] = [
  {
    id: 'l01-hello',
    number: 1,
    kind: 'phrases',
    minutes: 5,
    title: { en: 'Hello', sv: 'Hej', ar: 'مرحباً' },
    objective: {
      en: 'Greet someone and ask how they are.',
      sv: 'Hälsa på någon och fråga hur hen mår.',
      ar: 'أن تُلقي التحية وتسأل عن الحال.',
    },
    words: [
      w('marhaba', 'مرحباً', 'marḥaban', 'Hello', 'Hej'),
      w('ahlen', 'أهلاً', 'ahlan', 'Hi (warm reply)', 'Hej (varmt svar)'),
      w('kifak', 'كيف حالك؟', 'kayfa ḥāluka? / ḥāluki?', 'How are you?', 'Hur mår du?', GENDER_NOTE),
      w('mnih', 'بخير', 'bi-khayr', 'Good, fine', 'Bra'),
      w('hamdilla', 'الحمد لله', 'al-ḥamdu lillāh', 'Thank God (I’m well)', 'Gudskelov (jag mår bra)'),
      w('maasalame', 'مع السلامة', 'maʿa s-salāma', 'Goodbye', 'Hej då'),
    ],
    dialogue: [
      { speaker: 'A', ar: 'مرحباً!', latin: 'marḥaban!', en: 'Hello!', sv: 'Hej!' },
      { speaker: 'B', ar: 'أهلاً! كيف حالك؟', latin: 'ahlan! kayfa ḥāluka?', en: 'Hi! How are you?', sv: 'Hej! Hur mår du?' },
      { speaker: 'A', ar: 'بخير، الحمد لله.', latin: 'bi-khayr, al-ḥamdu lillāh.', en: 'Fine, thank God.', sv: 'Bra, gudskelov.' },
      { speaker: 'B', ar: 'مع السلامة!', latin: 'maʿa s-salāma!', en: 'Goodbye!', sv: 'Hej då!' },
    ],
  },
  {
    id: 'l02-intro',
    number: 2,
    kind: 'phrases',
    minutes: 6,
    title: { en: 'Introductions', sv: 'Presentera dig', ar: 'التعارف' },
    objective: {
      en: 'Say your name and where you are from.',
      sv: 'Säga vad du heter och var du kommer ifrån.',
      ar: 'أن تقول اسمك ومن أين أنت.',
    },
    words: [
      w('shu-ismak', 'ما اسمك؟', 'mā smuka? / mā smuki?', 'What’s your name?', 'Vad heter du?', GENDER_NOTE),
      w('ana-ismi', 'اسمي…', 'ismī…', 'My name is…', 'Jag heter…'),
      w('min-wen', 'من أين أنت؟', 'min ayna anta? / anti?', 'Where are you from?', 'Var kommer du ifrån?', GENDER_NOTE),
      w('ana-min', 'أنا من…', 'ana min…', 'I’m from…', 'Jag kommer från…'),
      w('tsharrafna', 'تشرّفنا', 'tasharrafnā', 'Nice to meet you', 'Trevligt att träffas'),
      w('ahla-w-sahla', 'أهلاً وسهلاً', 'ahlan wa sahlan', 'Welcome', 'Välkommen'),
    ],
    dialogue: [
      { speaker: 'A', ar: 'أهلاً وسهلاً! ما اسمك؟', latin: 'ahlan wa sahlan! mā smuka?', en: 'Welcome! What’s your name?', sv: 'Välkommen! Vad heter du?' },
      { speaker: 'B', ar: 'اسمي مارك. أنا من السويد.', latin: 'ismī Mark. ana min as-suwayd.', en: 'My name is Mark. I’m from Sweden.', sv: 'Jag heter Mark. Jag kommer från Sverige.' },
      { speaker: 'A', ar: 'تشرّفنا!', latin: 'tasharrafnā!', en: 'Nice to meet you!', sv: 'Trevligt att träffas!' },
    ],
  },
  {
    id: 'l03-everyday',
    number: 3,
    kind: 'phrases',
    minutes: 5,
    title: { en: 'Everyday words', sv: 'Vardagsord', ar: 'كلمات يومية' },
    objective: {
      en: 'Say yes, no, please and thank you.',
      sv: 'Säga ja, nej, snälla och tack.',
      ar: 'أن تقول نعم، لا، من فضلك، وشكراً.',
    },
    words: [
      w('eh', 'نعم', 'naʿam', 'Yes', 'Ja'),
      w('la', 'لا', 'lā', 'No', 'Nej'),
      w('shukran', 'شكراً', 'shukran', 'Thank you', 'Tack'),
      w('law-samaht', 'من فضلك', 'min faḍlika / faḍliki', 'Please, excuse me', 'Ursäkta, snälla', GENDER_NOTE),
      w('afwan', 'عفواً', 'ʿafwan', 'You’re welcome', 'Varsågod'),
      w('mashi', 'حسناً', 'ḥasanan', 'OK, fine', 'Okej'),
      w('yalla', 'هيّا', 'hayyā', 'Come on, let’s go', 'Kom igen, nu kör vi'),
    ],
    dialogue: [
      { speaker: 'A', ar: 'هل تريد شاياً؟', latin: 'hal turīdu shāyan?', en: 'Do you want tea?', sv: 'Vill du ha te?' },
      { speaker: 'B', ar: 'نعم، شكراً!', latin: 'naʿam, shukran!', en: 'Yes, thank you!', sv: 'Ja, tack!' },
      { speaker: 'A', ar: 'عفواً. هيّا!', latin: 'ʿafwan. hayyā!', en: 'You’re welcome. Let’s go!', sv: 'Varsågod. Nu kör vi!' },
    ],
  },
];

/** Letter groups from the curriculum (lessons 4–9). */
const LETTER_GROUPS: string[][] = [
  ['ا', 'ب', 'ت', 'ث'],
  ['ج', 'ح', 'خ', 'د', 'ذ'],
  ['ر', 'ز', 'س', 'ش'],
  ['ص', 'ض', 'ط', 'ظ'],
  ['ع', 'غ', 'ف', 'ق'],
  ['ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
];

const LETTER_LESSONS: Lesson[] = LETTER_GROUPS.map((group, i) => {
  const letters = group.map((c) => ALPHABET.find((l) => l.char === c)!);
  const n = i + 1;
  return {
    id: `l${String(4 + i).padStart(2, '0')}-letters${n}`,
    number: 4 + i,
    kind: 'letters' as const,
    minutes: 6,
    title: { en: `Letters ${n}: ${group.join(' ')}`, sv: `Bokstäver ${n}: ${group.join(' ')}`, ar: `الحروف ${n}: ${group.join(' ')}` },
    objective: {
      en: 'Recognise these letters, their sounds and their shapes.',
      sv: 'Känna igen bokstäverna, deras ljud och former.',
      ar: 'أن تتعرّف على هذه الحروف وأصواتها وأشكالها.',
    },
    words: letters.map((l) => ({
      // Ids predate the final-hamza spelling (bāʾ); strip it so saved progress keeps matching.
      id: `letter-${l.nameLatin.replace(/ʾ$/, '')}`,
      ar: l.char,
      latin: l.sound,
      en: l.hint.en,
      sv: l.hint.sv,
      letter: l,
    })),
  };
});

const NUMBERS: Lesson = {
  id: 'l10-numbers',
  number: 10,
  kind: 'phrases',
  minutes: 7,
  title: { en: 'Numbers 0–10', sv: 'Siffror 0–10', ar: 'الأرقام ٠–١٠' },
  objective: { en: 'Count from zero to ten.', sv: 'Räkna från noll till tio.', ar: 'أن تعدّ من الصفر إلى العشرة.' },
  words: [
    w('n0', 'صفر ٠', 'ṣifr', 'zero (0)', 'noll (0)'),
    w('n1', 'واحد ١', 'wāḥid', 'one (1)', 'ett (1)'),
    w('n2', 'اثنان ٢', 'ithnān', 'two (2)', 'två (2)'),
    w('n3', 'ثلاثة ٣', 'thalātha', 'three (3)', 'tre (3)'),
    w('n4', 'أربعة ٤', 'arbaʿa', 'four (4)', 'fyra (4)'),
    w('n5', 'خمسة ٥', 'khamsa', 'five (5)', 'fem (5)'),
    w('n6', 'ستة ٦', 'sitta', 'six (6)', 'sex (6)'),
    w('n7', 'سبعة ٧', 'sabʿa', 'seven (7)', 'sju (7)'),
    w('n8', 'ثمانية ٨', 'thamāniya', 'eight (8)', 'åtta (8)'),
    w('n9', 'تسعة ٩', 'tisʿa', 'nine (9)', 'nio (9)'),
    w('n10', 'عشرة ١٠', 'ʿashara', 'ten (10)', 'tio (10)'),
  ],
};

const ORDERED: Lesson[] = [
  ...PHRASE_LESSONS,
  ...LETTER_LESSONS,
  PRONOUNS_LESSON,
  MARKS_LESSON,
  FIRST_WORDS_LESSON,
  NUMBERS,
  NUMBERS2_LESSON,
  ...LEVEL1_LESSONS,
  ...LEVEL2_LESSONS,
];
const byId = Object.fromEntries(ORDERED.flatMap((l) => l.words).map((x) => [x.id, x]));
ORDERED.push(
  reviewLesson((id) => {
    if (!byId[id]) throw new Error(`review lesson: unknown word ${id}`);
    return byId[id];
  }),
  ...LIFE_LESSONS,
);

/**
 * All lessons in path order. Ids stay fixed so saved progress survives
 * reordering; the displayed number comes from the position.
 */
export const LESSONS: Lesson[] = ORDERED.map((l, i) => ({ ...l, number: i + 1 }));

export function lessonById(id: string) {
  return LESSONS.find((l) => l.id === id);
}

export const ALL_WORDS: Record<string, Word> = Object.fromEntries(
  LESSONS.flatMap((l) => l.words).map((x) => [x.id, x]),
);

/** The other words taught in the same lesson, used for review distractors. */
export function siblings(wordId: string): Word[] {
  const l = LESSONS.find((x) => x.words.some((w) => w.id === wordId));
  return l ? l.words : Object.values(ALL_WORDS);
}
