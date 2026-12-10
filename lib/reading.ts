import type { Tri } from './lesson-helpers';
import { letterById } from './alphabet';
import { letterSounds, type Vowel } from './letter-sounds';
import { TOPICS, exampleAudioId } from './grammar';
import { STORIES, storyLineId } from './stories';

/**
 * Learn to read: a step-by-step path from a letter with a vowel mark to whole
 * sentences. short vowels → long vowels → sukūn → shadda → tanwīn → al- →
 * words in syllables → sentences. All Arabic is fully vowelled Fusha.
 * Draft content: needs review by an Arabic teacher.
 *
 * Every item shows the Arabic, how it is read, and why it is read that way.
 * Audio reuses an existing recording when the exact text has one (letter
 * sounds, grammar examples, story lines); the rest is read by the device voice
 * until it is recorded (ids rd-<step>.<i>).
 *
 * Translations: en/sv/ar here; de/fr/ru/uk in lib/translations/reading/*.json,
 * keyed by the English text.
 */

export type Texts = { en: string; sv?: string; ar?: string };

export type ReadItem = {
  ar: string;
  latin: string;
  /** Why it reads this way. */
  note?: Texts;
  /** What it means, for words and sentences. */
  meaning?: Texts;
  /** The word split into syllables, as read. */
  parts?: string[];
  /** An existing recording of exactly this text. */
  audio?: string;
  /** What the device voice should read, when it differs from `ar`. */
  spoken?: string;
};

export type ReadStep = {
  id: string;
  title: Tri;
  goal: Tri;
  explain: Tri[];
  items: ReadItem[];
  /** A page elsewhere on the site that goes further. */
  more?: { path: string; label: Tri };
};

export const readingProgressId = (stepId: string) => `read-${stepId}`;
export const readingAudioId = (step: ReadStep, i: number) => step.items[i].audio ?? `rd-${step.id}.${i}`;

/* ---------- Shared notes ---------- */

const N = {
  fatha: { en: 'fatḥa: a small line above → a', sv: 'fatḥa: ett litet streck ovanför → a', ar: 'فتحة فوق الحرف ← a' },
  kasra: { en: 'kasra: a small line below → i', sv: 'kasra: ett litet streck under → i', ar: 'كسرة تحت الحرف ← i' },
  damma: { en: 'ḍamma: a small wāw above → u', sv: 'ḍamma: ett litet wāw ovanför → u', ar: 'ضمّة فوق الحرف ← u' },
  longA: { en: 'fatḥa + ا → long ā', sv: 'fatḥa + ا → långt ā', ar: 'فتحة + ألف ← ā طويلة' },
  longI: { en: 'kasra + ي → long ī', sv: 'kasra + ي → långt ī', ar: 'كسرة + ياء ← ī طويلة' },
  longU: { en: 'ḍamma + و → long ū', sv: 'ḍamma + و → långt ū', ar: 'ضمّة + واو ← ū طويلة' },
  sukun: { en: 'sukūn: the letter has no vowel and closes the syllable', sv: 'sukun: bokstaven har ingen vokal och stänger stavelsen', ar: 'سكون: الحرف بلا حركة ويُغلق المقطع' },
  aw: { en: 'fatḥa + وْ → aw', sv: 'fatḥa + وْ → aw', ar: 'فتحة + واو ساكنة ← aw' },
  ay: { en: 'fatḥa + يْ → ay', sv: 'fatḥa + يْ → ay', ar: 'فتحة + ياء ساكنة ← ay' },
  shadda: { en: 'shadda: say the letter twice', sv: 'shadda: säg bokstaven två gånger', ar: 'شدّة: الحرف يُنطق مرّتين' },
  un: { en: 'ٌ two ḍammas → -un', sv: 'ٌ två ḍamma → -un', ar: 'تنوين ضمّ ← -un' },
  an: { en: 'ً two fatḥas → -an (the ا is not said)', sv: 'ً två fatḥa → -an (ا uttalas inte)', ar: 'تنوين فتح ← -an (الألف لا تُنطق)' },
  in: { en: 'ٍ two kasras → -in', sv: 'ٍ två kasra → -in', ar: 'تنوين كسر ← -in' },
  sun: { en: 'sun letter: the l is silent', sv: 'solbokstav: l hörs inte', ar: 'حرف شمسي: اللام لا تُنطق' },
  moon: { en: 'moon letter: you say the l', sv: 'månbokstav: l hörs', ar: 'حرف قمري: اللام تُنطق' },
  taa: { en: 'ة is read t before an ending', sv: 'ة läses t före en ändelse', ar: 'التاء المربوطة تُنطق تاءً قبل الحركة' },
} satisfies Record<string, Tri>;

const m = (en: string, sv: string): Texts => ({ en, sv });

/** A letter sound from the Letters page (same recording). `long` shows it with its long vowel, as it is spoken. */
function sound(char: string, vowel: Vowel, note: Texts, long = false): ReadItem {
  const s = letterSounds(letterById(char)!).find((x) => x.vowel === vowel)!;
  return { ar: long ? s.spoken : s.ar, latin: long ? s.latin.replace(/[aiu]$/, (v) => ({ a: 'ā', i: 'ī', u: 'ū' })[v]!) : s.latin, note, audio: s.id };
}

/** A grammar example (same recording), with its meaning. */
function example(topicId: string, i: number, latin: string, note?: Texts, parts?: string[]): ReadItem {
  const e = TOPICS.find((x) => x.id === topicId)!.examples[i];
  return { ar: e.ar, latin, note, meaning: m(e.en, e.sv), parts, audio: exampleAudioId(topicId, i) };
}

/** A sentence from a story (same recording). */
function storyLine(slug: string, i: number): ReadItem {
  const s = STORIES.find((x) => x.id === `story-${slug}`)!;
  const l = s.lines[i];
  return { ar: l.ar, latin: l.latin, meaning: m(l.en, l.sv), audio: storyLineId(s.id, i) };
}

const word = (ar: string, latin: string, meaning: Texts, note?: Texts, parts?: string[], spoken?: string): ReadItem => ({
  ar,
  latin,
  meaning,
  note,
  parts,
  spoken,
});

/* ---------- The steps ---------- */

export const READING_STEPS: ReadStep[] = [
  {
    id: 'short-vowels',
    title: { en: 'Short vowels', sv: 'Korta vokaler', ar: 'الحركات القصيرة' },
    goal: { en: 'Read a letter with fatḥa, kasra and ḍamma.', sv: 'Läsa en bokstav med fatḥa, kasra och ḍamma.', ar: 'أن تقرأ الحرف مع الفتحة والكسرة والضمّة.' },
    explain: [
      {
        en: 'Arabic letters are consonants. The short vowels are small marks above or below the letter.',
        sv: 'Arabiska bokstäver är konsonanter. De korta vokalerna är små tecken över eller under bokstaven.',
        ar: 'الحروفُ العربيّةُ صوامتُ، والحركاتُ القصيرةُ علاماتٌ صغيرةٌ فوقَ الحرفِ أو تحتَه.',
      },
      {
        en: 'A letter and its vowel are read together as one sound: بَ = ba.',
        sv: 'Bokstaven och dess vokal läses tillsammans som ett ljud: بَ = ba.',
        ar: 'يُقرأُ الحرفُ مع حركتِه صوتاً واحداً: بَ = ba.',
      },
      {
        en: 'Beginners’ books, children’s books and the Quran show the marks. Newspapers usually leave them out.',
        sv: 'Nybörjarböcker, barnböcker och Koranen visar tecknen. Tidningar brukar utelämna dem.',
        ar: 'تظهرُ الحركاتُ في كتبِ المبتدئينَ والأطفالِ وفي القرآنِ، وتُحذَفُ عادةً في الصحفِ.',
      },
    ],
    items: [
      sound('ب', 'a', N.fatha),
      sound('ب', 'i', N.kasra),
      sound('ب', 'u', N.damma),
      sound('س', 'a', N.fatha),
      sound('س', 'i', N.kasra),
      sound('س', 'u', N.damma),
      sound('م', 'a', N.fatha),
      sound('م', 'i', N.kasra),
      sound('م', 'u', N.damma),
    ],
    more: { path: 'letters', label: { en: 'All 28 letters and their sounds', sv: 'Alla 28 bokstäver och deras ljud', ar: 'الحروف الثمانية والعشرون وأصواتها' } },
  },
  {
    id: 'long-vowels',
    title: { en: 'Long vowels', sv: 'Långa vokaler', ar: 'حروف المدّ' },
    goal: { en: 'Stretch a vowel with the letters ا و ي.', sv: 'Förlänga en vokal med bokstäverna ا و ي.', ar: 'أن تمدّ الصوت بالألف والياء والواو.' },
    explain: [
      { en: 'ا after a fatḥa makes a long ā: بَا = bā.', sv: 'ا efter fatḥa ger ett långt ā: بَا = bā.', ar: 'الألفُ بعدَ الفتحةِ تمدُّ الصوتَ: بَا = bā.' },
      { en: 'ي after a kasra makes a long ī: بِي = bī.', sv: 'ي efter kasra ger ett långt ī: بِي = bī.', ar: 'الياءُ بعدَ الكسرةِ تمدُّ الصوتَ: بِي = bī.' },
      { en: 'و after a ḍamma makes a long ū: بُو = bū.', sv: 'و efter ḍamma ger ett långt ū: بُو = bū.', ar: 'الواوُ بعدَ الضمّةِ تمدُّ الصوتَ: بُو = bū.' },
      {
        en: 'Hold a long vowel about twice as long as a short one. The length can change the meaning.',
        sv: 'Håll en lång vokal ungefär dubbelt så länge som en kort. Längden kan ändra betydelsen.',
        ar: 'المدُّ ضعفُ الحركةِ القصيرةِ تقريباً، وقد يُغيّرُ المعنى.',
      },
    ],
    items: [
      sound('ب', 'a', N.longA, true),
      sound('ب', 'i', N.longI, true),
      sound('ب', 'u', N.longU, true),
      sound('ن', 'a', N.longA, true),
      sound('ن', 'i', N.longI, true),
      sound('ن', 'u', N.longU, true),
      word('لَا', 'lā', m('no', 'nej'), N.longA),
      word('فِي', 'fī', m('in', 'i'), N.longI),
      word('سَامِي', 'sā-mī', m('Sami (a name)', 'Sami (ett namn)'), N.longA, ['سَا', 'مِي']),
      word('لُولُو', 'lū-lū', m('Lulu (the cat in a story)', 'Lulu (katten i en berättelse)'), N.longU, ['لُو', 'لُو']),
    ],
  },
  {
    id: 'sukun',
    title: { en: 'Sukūn: no vowel', sv: 'Sukun: ingen vokal', ar: 'السكون' },
    goal: { en: 'Read a letter that has no vowel.', sv: 'Läsa en bokstav som inte har någon vokal.', ar: 'أن تقرأ الحرف الساكن.' },
    explain: [
      {
        en: 'Sukūn ( ْ ) is a small circle above a letter: the letter has no vowel of its own.',
        sv: 'Sukun ( ْ ) är en liten ring ovanför bokstaven: bokstaven har ingen egen vokal.',
        ar: 'السكونُ ( ْ ) دائرةٌ صغيرةٌ فوقَ الحرفِ، ومعناها أنّ الحرفَ بلا حركةٍ.',
      },
      {
        en: 'It closes the syllable before it: مِنْ is one syllable, min.',
        sv: 'Den stänger stavelsen före: مِنْ är en stavelse, min.',
        ar: 'الساكنُ يُغلقُ المقطعَ الذي قبلَه: مِنْ مقطعٌ واحدٌ.',
      },
      {
        en: 'وْ and يْ after a fatḥa make the sounds aw and ay: أَوْ = aw, أَيْ = ay.',
        sv: 'وْ och يْ efter fatḥa ger ljuden aw och ay: أَوْ = aw, أَيْ = ay.',
        ar: 'الواوُ والياءُ الساكنتانِ بعدَ الفتحةِ تُنطقانِ aw وay: أَوْ، أَيْ.',
      },
    ],
    items: [
      sound('ب', '0', N.sukun),
      sound('م', '0', N.sukun),
      word('مِنْ', 'min', m('from', 'från'), N.sukun),
      word('هَلْ', 'hal', m('(starts a yes/no question)', '(inleder en ja/nej-fråga)'), N.sukun),
      word('لَمْ', 'lam', m('did not', 'gjorde inte'), N.sukun),
      { ...sound('و', '0', N.aw), meaning: m('or', 'eller') },
      { ...sound('ي', '0', N.ay), meaning: m('that is', 'det vill säga') },
      word('بَيْنَ', 'bay-na', m('between', 'mellan'), N.ay, ['بَيْ', 'نَ']),
    ],
  },
  {
    id: 'shadda',
    title: { en: 'Shadda: a doubled letter', sv: 'Shadda: dubbel bokstav', ar: 'الشدّة' },
    goal: { en: 'Read a letter with shadda.', sv: 'Läsa en bokstav med shadda.', ar: 'أن تقرأ الحرف المشدّد.' },
    explain: [
      {
        en: 'Shadda ( ّ ) looks like a small w above the letter. Say the letter twice: once to close a syllable, once to open the next.',
        sv: 'Shadda ( ّ ) ser ut som ett litet w ovanför bokstaven. Säg bokstaven två gånger: en gång som stänger en stavelse och en gång som öppnar nästa.',
        ar: 'الشدّةُ ( ّ ) تُشبهُ حرفَ w صغيراً فوقَ الحرفِ، والحرفُ المشدّدُ حرفانِ: الأوّلُ ساكنٌ يُغلقُ مقطعاً، والثاني متحرّكٌ يبدأُ المقطعَ التالي.',
      },
      {
        en: 'The vowel sits on the shadda; a kasra sits just under it or under the letter.',
        sv: 'Vokalen sitter på shadda; kasra sitter strax under den eller under bokstaven.',
        ar: 'توضعُ الحركةُ فوقَ الشدّةِ، والكسرةُ تحتَها أو تحتَ الحرفِ.',
      },
    ],
    items: [
      word('ثُمَّ', 'thum-ma', m('then', 'sedan'), N.shadda, ['ثُمْ', 'مَ']),
      word('أُمِّي', 'um-mī', m('my mother', 'min mamma'), N.shadda, ['أُمْ', 'مِي']),
      word('عَلَّمَ', 'ʿal-la-ma', m('he taught', 'han lärde ut'), N.shadda, ['عَلْ', 'لَ', 'مَ']),
      example('gender', 2, 'mu-ʿal-lim', N.shadda, ['مُ', 'عَلْ', 'لِمْ']),
      example('pronoun-endings', 6, 'say-yā-ra-tī', N.shadda, ['سَيْ', 'يَا', 'رَ', 'تِي']),
    ],
  },
  {
    id: 'tanween',
    title: { en: 'Tanwīn: the -n ending', sv: 'Tanwin: n-ändelsen', ar: 'التنوين' },
    goal: { en: 'Read the endings -un, -an and -in.', sv: 'Läsa ändelserna -un, -an och -in.', ar: 'أن تقرأ تنوين الضمّ والفتح والكسر.' },
    explain: [
      {
        en: 'A doubled vowel mark at the end of a word adds an n: -un, -an, -in. It usually means “a”: كِتَابٌ = a book.',
        sv: 'Ett dubbelt vokaltecken i slutet av ett ord lägger till ett n: -un, -an, -in. Det betyder oftast ”en/ett”: كِتَابٌ = en bok.',
        ar: 'التنوينُ حركةٌ مكرّرةٌ في آخرِ الاسمِ تُنطقُ نوناً ساكنةً، ويدلُّ غالباً على النكرةِ: كِتَابٌ.',
      },
      {
        en: 'With -an an extra ا is usually written, but it is not said as a long ā: كِتَابًا = kitāban.',
        sv: 'Med -an skrivs oftast ett extra ا, men det uttalas inte som ett långt ā: كِتَابًا = kitāban.',
        ar: 'مع تنوينِ الفتحِ تُكتبُ ألفٌ غالباً، ولا تُنطقُ مدّاً: كِتَابًا.',
      },
      {
        en: 'When you stop at the end of a sentence, you can drop the ending: كِتَابٌ is said kitāb, and -an becomes -ā.',
        sv: 'När du stannar i slutet av en mening kan ändelsen falla bort: كِتَابٌ uttalas kitāb, och -an blir -ā.',
        ar: 'عندَ الوقفِ في آخرِ الجملةِ نُسكّنُ الآخرَ: كِتَابْ، وتنوينُ الفتحِ يصيرُ ألفاً.',
      },
    ],
    items: [
      word('كِتَابٌ', 'ki-tā-bun', m('a book', 'en bok'), N.un, ['كِ', 'تَا', 'بُنْ']),
      word('كِتَابًا', 'ki-tā-ban', m('a book', 'en bok'), N.an, ['كِ', 'تَا', 'بَنْ']),
      word('كِتَابٍ', 'ki-tā-bin', m('a book', 'en bok'), N.in, ['كِ', 'تَا', 'بِنْ']),
      word('وَلَدٌ', 'wa-la-dun', m('a boy', 'en pojke'), N.un, ['وَ', 'لَ', 'دُنْ']),
      word('شُكْرًا', 'shuk-ran', m('thank you', 'tack'), N.an, ['شُكْ', 'رَنْ']),
      word('صَبَاحًا', 'ṣa-bā-ḥan', m('in the morning', 'på morgonen'), N.an, ['صَ', 'بَا', 'حَنْ']),
    ],
  },
  {
    id: 'al',
    title: { en: 'al- (the) and the sun letters', sv: 'al- (bestämd form) och solbokstäverna', ar: 'أل التعريف' },
    goal: { en: 'Read “the” before any letter.', sv: 'Läsa bestämd form före varje bokstav.', ar: 'أن تقرأ «ال» قبل أيّ حرف.' },
    explain: [
      { en: 'اَلْ at the start of a word means “the”.', sv: 'اَلْ i början av ett ord ger bestämd form.', ar: '«ال» في أوّلِ الاسمِ أداةُ تعريفٍ.' },
      {
        en: 'Before a moon letter you say the l (the ل has a sukūn): اَلْقَمَرُ = al-qamar.',
        sv: 'Före en månbokstav uttalas l (ل har sukun): اَلْقَمَرُ = al-qamar.',
        ar: 'قبلَ الحرفِ القمريِّ تُنطقُ اللامُ وعليها سكونٌ: اَلْقَمَرُ.',
      },
      {
        en: 'Before a sun letter the l is silent and the next letter has a shadda: اَلشَّمْسُ = ash-shams.',
        sv: 'Före en solbokstav hörs inte l och nästa bokstav har shadda: اَلشَّمْسُ = ash-shams.',
        ar: 'قبلَ الحرفِ الشمسيِّ لا تُنطقُ اللامُ ويُشدَّدُ الحرفُ بعدَها: اَلشَّمْسُ.',
      },
      {
        en: 'Inside a sentence the a of al- is not said: فِي البَيْتِ = fi l-bayti.',
        sv: 'Inne i en mening uttalas inte a i al-: فِي البَيْتِ = fi l-bayti.',
        ar: 'في وسطِ الكلامِ لا تُنطقُ همزةُ «ال»: فِي البَيْتِ.',
      },
    ],
    // The grammar topic's examples, sun or moon by the mark on the ل.
    items: TOPICS.find((x) => x.id === 'sun-moon')!.examples.map((e, i) =>
      example('sun-moon', i, e.latin, e.ar.charAt(3) === 'ْ' ? N.moon : N.sun),
    ),
    more: { path: 'grammar/sun-moon', label: { en: 'Practise the sun and moon letters', sv: 'Öva sol- och månbokstäverna', ar: 'تمرّن على الحروف الشمسية والقمرية' } },
  },
  {
    id: 'words',
    title: { en: 'Whole words', sv: 'Hela ord', ar: 'قراءة الكلمات' },
    goal: { en: 'Split a word into syllables and read it.', sv: 'Dela ett ord i stavelser och läsa det.', ar: 'أن تقسّم الكلمة إلى مقاطع وتقرأها.' },
    explain: [
      {
        en: 'Every syllable starts with a letter and its vowel. It ends after a short vowel, or after a long vowel or a letter with sukūn.',
        sv: 'Varje stavelse börjar med en bokstav och dess vokal. Den slutar efter en kort vokal, eller efter en lång vokal eller en bokstav med sukun.',
        ar: 'يبدأُ كلُّ مقطعٍ بحرفٍ متحرّكٍ، وينتهي بعدَ الحركةِ أو بعدَ حرفِ مدٍّ أو حرفٍ ساكنٍ.',
      },
      {
        en: 'Read slowly, syllable by syllable. Then say the whole word at normal speed.',
        sv: 'Läs långsamt, stavelse för stavelse. Säg sedan hela ordet i normal takt.',
        ar: 'اقرأْ ببطءٍ مقطعاً مقطعاً، ثمّ انطقِ الكلمةَ كاملةً بسرعةٍ عاديّةٍ.',
      },
      {
        en: 'ة at the end is read t before an ending (-tun) and -a when you stop.',
        sv: 'ة i slutet läses t före en ändelse (-tun) och -a när du stannar.',
        ar: 'التاءُ المربوطةُ تُنطقُ تاءً مع الحركةِ، وهاءً عندَ الوقفِ.',
      },
    ],
    items: [
      word('قَلَمٌ', 'qa-la-mun', m('a pen', 'en penna'), undefined, ['قَ', 'لَ', 'مُنْ']),
      word('صَدِيقٌ', 'ṣa-dī-qun', m('a friend', 'en vän'), undefined, ['صَ', 'دِي', 'قُنْ']),
      word('مَدْرَسَةٌ', 'mad-ra-sa-tun', m('a school', 'en skola'), N.taa, ['مَدْ', 'رَ', 'سَ', 'تُنْ']),
      word('طَالِبَةٌ', 'ṭā-li-ba-tun', m('a student (woman)', 'en student (kvinna)'), N.taa, ['طَا', 'لِ', 'بَ', 'تُنْ']),
      word('مَكْتَبَةٌ', 'mak-ta-ba-tun', m('a library, a bookshop', 'ett bibliotek, en bokhandel'), N.taa, ['مَكْ', 'تَ', 'بَ', 'تُنْ']),
      word('يَكْتُبُونَ', 'yak-tu-bū-na', m('they write', 'de skriver'), undefined, ['يَكْ', 'تُ', 'بُو', 'نَ']),
    ],
  },
  {
    id: 'sentences',
    title: { en: 'Short sentences', sv: 'Korta meningar', ar: 'جمل قصيرة' },
    goal: { en: 'Read a short sentence smoothly.', sv: 'Läsa en kort mening flytande.', ar: 'أن تقرأ جملة قصيرة بطلاقة.' },
    explain: [
      {
        en: 'Read word by word first, then the whole sentence in one breath.',
        sv: 'Läs först ord för ord, sedan hela meningen i ett andetag.',
        ar: 'اقرأْ كلمةً كلمةً أوّلاً، ثمّ الجملةَ كاملةً في نَفَسٍ واحدٍ.',
      },
      {
        en: 'Link the words: an ا with no mark at the start of a word (as in al-) is not said in the middle of a sentence.',
        sv: 'Bind ihop orden: ett ا utan tecken i början av ett ord (som i al-) uttalas inte mitt i en mening.',
        ar: 'صِلِ الكلماتِ: همزةُ الوصلِ (كما في «ال») لا تُنطقُ في وسطِ الكلامِ.',
      },
      {
        en: 'At the full stop you can drop the last short vowel or -un, as most readers do: bayt instead of baytun.',
        sv: 'Vid punkten kan du släppa den sista korta vokalen eller -un, som de flesta gör: bayt i stället för baytun.',
        ar: 'عندَ النقطةِ يجوزُ الوقفُ بالسكونِ، كما يفعلُ أكثرُ القرّاءِ: بَيْتْ بدلَ بَيْتٌ.',
      },
    ],
    items: [
      word('هٰذَا بَيْتٌ.', 'hādhā baytun.', m('This is a house.', 'Det här är ett hus.')),
      word('أَنَا طَالِبٌ.', 'anā ṭālibun.', m('I am a student.', 'Jag är student.')),
      storyLine('cat', 1),
      storyLine('cat', 0),
      storyLine('friend', 4),
      storyLine('market', 0),
      storyLine('restaurant', 5),
    ],
    more: { path: 'stories', label: { en: 'Read the short stories', sv: 'Läs de korta berättelserna', ar: 'اقرأ القصص القصيرة' } },
  },
];

export function readingStepById(id: string) {
  return READING_STEPS.find((s) => s.id === id);
}

/** Every reading item without its own recording, for the recording page and audio generation. */
export function readingRecordItems() {
  return READING_STEPS.flatMap((s) =>
    s.items.flatMap((x, i) => (x.audio ? [] : [{ id: readingAudioId(s, i), ar: x.spoken ?? x.ar, latin: x.latin, en: x.meaning?.en ?? x.note?.en ?? '' }])),
  );
}
