/**
 * Common verbs, conjugated in the past (الماضي) and present (المضارع) for
 * eight persons. All are regular three-letter verbs, so the forms are built
 * from the root and two vowels; أَكَلَ has one spelling override (آكُلُ).
 * Fully vowelled Modern Standard Arabic. Draft: needs review by an Arabic teacher.
 */

export type PersonId = 'i' | 'you-m' | 'you-f' | 'he' | 'she' | 'we' | 'you-pl' | 'they';
export type Tense = 'past' | 'present';

/** en glosses match the pronoun lesson, so lib/translations already covers them. */
export const PERSONS: { id: PersonId; ar: string; latin: string; en: string; sv: string }[] = [
  { id: 'i', ar: 'أَنَا', latin: 'ana', en: 'I', sv: 'jag' },
  { id: 'you-m', ar: 'أَنْتَ', latin: 'anta', en: 'you (to a man)', sv: 'du (till en man)' },
  { id: 'you-f', ar: 'أَنْتِ', latin: 'anti', en: 'you (to a woman)', sv: 'du (till en kvinna)' },
  { id: 'he', ar: 'هُوَ', latin: 'huwa', en: 'he', sv: 'han' },
  { id: 'she', ar: 'هِيَ', latin: 'hiya', en: 'she', sv: 'hon' },
  { id: 'we', ar: 'نَحْنُ', latin: 'naḥnu', en: 'we', sv: 'vi' },
  { id: 'you-pl', ar: 'أَنْتُمْ', latin: 'antum', en: 'you (plural)', sv: 'ni' },
  { id: 'they', ar: 'هُمْ', latin: 'hum', en: 'they', sv: 'de' },
];

const FATHA = 'َ';
const DAMMA = 'ُ';
const KASRA = 'ِ';
const SUKUN = 'ْ';
type V = 'a' | 'i' | 'u';
const MARK: Record<V, string> = { a: FATHA, i: KASRA, u: DAMMA };

export type Verb = {
  id: string;
  /** Root letters, e.g. ['ك', 'ت', 'ب']. */
  root: [string, string, string];
  /** Latin for each root letter. */
  rootLatin: [string, string, string];
  /** Middle vowel in the past (kataba: a, shariba: i) and present (yaktubu: u). */
  pastV: V;
  presV: V;
  en: string;
  sv: string;
  /** Exceptions: `${tense}:${person}` → { ar, latin }. */
  override?: Partial<Record<`${Tense}:${PersonId}`, { ar: string; latin: string }>>;
};

const v = (id: string, root: string, rootLatin: [string, string, string], pastV: V, presV: V, en: string, sv: string, override?: Verb['override']): Verb => ({
  id,
  root: [...root] as [string, string, string],
  rootLatin,
  pastV,
  presV,
  en,
  sv,
  override,
});

export const VERBS: Verb[] = [
  v('katab', 'كتب', ['k', 't', 'b'], 'a', 'u', 'to write', 'att skriva'),
  v('dhahab', 'ذهب', ['dh', 'h', 'b'], 'a', 'a', 'to go', 'att gå, åka'),
  v('akal', 'أكل', ['ʾ', 'k', 'l'], 'a', 'u', 'to eat', 'att äta', { 'present:i': { ar: 'آكُلُ', latin: 'ākulu' } }),
  v('sharib', 'شرب', ['sh', 'r', 'b'], 'i', 'a', 'to drink', 'att dricka'),
  v('daras', 'درس', ['d', 'r', 's'], 'a', 'u', 'to study', 'att studera'),
  v('fatah', 'فتح', ['f', 't', 'ḥ'], 'a', 'a', 'to open', 'att öppna'),
  v('jalas', 'جلس', ['j', 'l', 's'], 'a', 'i', 'to sit', 'att sitta'),
  v('samia', 'سمع', ['s', 'm', 'ʿ'], 'i', 'a', 'to hear', 'att höra'),
  v('amil', 'عمل', ['ʿ', 'm', 'l'], 'i', 'a', 'to work', 'att arbeta'),
  v('laib', 'لعب', ['l', 'ʿ', 'b'], 'i', 'a', 'to play', 'att leka, spela'),
  v('raja', 'رجع', ['r', 'j', 'ʿ'], 'a', 'i', 'to come back', 'att komma tillbaka'),
  v('kharaj', 'خرج', ['kh', 'r', 'j'], 'a', 'u', 'to go out', 'att gå ut'),
];

export function verbById(id: string) {
  return VERBS.find((x) => x.id === id);
}

/* Past: stem C1aC2vC3 + ending. Present: prefix + C1ْC2vC3 + ending. */
const PAST_END: Record<PersonId, [string, string]> = {
  i: [SUKUN + 'تُ', 'tu'],
  'you-m': [SUKUN + 'تَ', 'ta'],
  'you-f': [SUKUN + 'تِ', 'ti'],
  he: [FATHA, 'a'],
  she: [FATHA + 'تْ', 'at'],
  we: [SUKUN + 'نَا', 'nā'],
  'you-pl': [SUKUN + 'تُمْ', 'tum'],
  they: [DAMMA + 'وا', 'ū'],
};
const PRES_PRE: Record<PersonId, [string, string]> = {
  i: ['أَ', 'a'],
  'you-m': ['تَ', 'ta'],
  'you-f': ['تَ', 'ta'],
  he: ['يَ', 'ya'],
  she: ['تَ', 'ta'],
  we: ['نَ', 'na'],
  'you-pl': ['تَ', 'ta'],
  they: ['يَ', 'ya'],
};
const PRES_END: Record<PersonId, [string, string]> = {
  i: [DAMMA, 'u'],
  'you-m': [DAMMA, 'u'],
  'you-f': [KASRA + 'ينَ', 'īna'],
  he: [DAMMA, 'u'],
  she: [DAMMA, 'u'],
  we: [DAMMA, 'u'],
  'you-pl': [DAMMA + 'ونَ', 'ūna'],
  they: [DAMMA + 'ونَ', 'ūna'],
};

/** Latin starts without the glottal stop: ʾakala → akala. */
const dropInitialStop = (s: string) => s.replace(/^ʾ/, '');

export function conjugate(verb: Verb, tense: Tense, person: PersonId): { ar: string; latin: string } {
  const o = verb.override?.[`${tense}:${person}`];
  if (o) return o;
  const [c1, c2, c3] = verb.root;
  const [l1, l2, l3] = verb.rootLatin;
  if (tense === 'past') {
    const [e, el] = PAST_END[person];
    return {
      ar: c1 + FATHA + c2 + MARK[verb.pastV] + c3 + e,
      latin: dropInitialStop(`${l1}a${l2}${verb.pastV}${l3}${el}`),
    };
  }
  const [p, pl] = PRES_PRE[person];
  const [e, el] = PRES_END[person];
  return {
    ar: p + c1 + SUKUN + c2 + MARK[verb.presV] + c3 + e,
    latin: `${pl}${l1}${l2}${verb.presV}${l3}${el}`,
  };
}

/** Dictionary form: كَتَبَ / يَكْتُبُ. */
export function verbHeadword(verb: Verb) {
  return { past: conjugate(verb, 'past', 'he'), present: conjugate(verb, 'present', 'he') };
}

/** Progress id for a finished verb drill. */
export const verbProgressId = (id: string) => `verb-${id}`;
/** Recording of the dictionary form: كَتَبَ، يَكْتُبُ. */
export const verbHeadAudioId = (id: string) => `vb-${id}.head`;
export const verbAudioId = (id: string, tense: Tense, person: PersonId) => `vb-${id}.${tense}.${person}`;
