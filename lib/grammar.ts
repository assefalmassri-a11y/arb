import type { Tri } from './lesson-helpers';
import { numberWord, numberLatin, timeWord, timeLatin, clock, arDigits, type ClockMinute } from './numbers';

/**
 * Short grammar and "numbers, time and dates" topics for the Practice area.
 * Each topic: a few rule lines, vowelled examples, then exercises.
 * All Arabic is Modern Standard Arabic (Fusha), fully vowelled.
 * Draft content: needs review by an Arabic teacher.
 *
 * Exercises list the right option FIRST; the quiz shuffles them.
 * An option (or `show`) is Arabic when it is a plain string, otherwise a
 * translated text ({ en, sv, ar }; Latin spellings use en only).
 */

export type Texts = { en: string; sv?: string; ar?: string };
export type Opt = string | Texts;
export type Example = { ar: string; latin: string; en: string; sv: string };
export type Exercise = { prompt: Tri; show: Opt; options: Opt[] };
export type TopicGroup = 'grammar' | 'numbers';

export type Topic = {
  id: string;
  group: TopicGroup;
  title: Tri;
  objective: Tri;
  rules: Tri[];
  examples: Example[];
  exercises: Exercise[];
  /** Adds generated questions: from the examples' meanings, or a number/time drill. */
  drill?: 'vocab' | 'numbers' | 'time';
};

const ex = (ar: string, latin: string, en: string, sv: string): Example => ({ ar, latin, en, sv });

/* ---------- Shared prompts and labels ---------- */

const P = {
  feminine: { en: 'Which is the feminine form?', sv: 'Vilken är den feminina formen?', ar: 'ما صيغة المؤنّث؟' },
  complete: { en: 'Complete the phrase', sv: 'Gör klart frasen', ar: 'أكمل العبارة' },
  gender: { en: 'Masculine or feminine?', sv: 'Maskulinum eller femininum?', ar: 'مذكّر أم مؤنّث؟' },
  howSay: { en: 'How do you say this?', sv: 'Hur säger man det här?', ar: 'كيف تقول هذا؟' },
  means: { en: 'What does this mean?', sv: 'Vad betyder det här?', ar: 'ما معنى هذا؟' },
  addAl: { en: 'Add “al-” (the). How do you say it?', sv: 'Lägg till ”al-” (bestämd form). Hur uttalas det?', ar: 'أضِف «ال». كيف تُنطق الكلمة؟' },
  sunMoon: { en: 'Sun letter or moon letter?', sv: 'Solbokstav eller månbokstav?', ar: 'حرف شمسي أم قمري؟' },
} satisfies Record<string, Tri>;

const MASC: Tri = { en: 'masculine', sv: 'maskulinum', ar: 'مذكّر' };
const FEM: Tri = { en: 'feminine', sv: 'femininum', ar: 'مؤنّث' };
const SUN: Tri = { en: 'sun letter: the l is silent', sv: 'solbokstav: l hörs inte', ar: 'حرف شمسي: اللام لا تُنطق' };
const MOON: Tri = { en: 'moon letter: you say the l', sv: 'månbokstav: l hörs', ar: 'حرف قمري: اللام تُنطق' };
const latin = (s: string): Texts => ({ en: s });
const gl = (en: string, sv: string): Texts => ({ en, sv });

/* ---------- Grammar ---------- */

const GENDER: Topic = {
  id: 'gender',
  group: 'grammar',
  title: { en: 'Masculine and feminine', sv: 'Maskulinum och femininum', ar: 'المذكَّر والمؤنَّث' },
  objective: { en: 'Tell masculine and feminine words apart.', sv: 'Skilja på maskulina och feminina ord.', ar: 'أن تميّز بين المذكّر والمؤنّث.' },
  rules: [
    { en: 'Every noun is either masculine or feminine.', sv: 'Varje substantiv är antingen maskulint eller feminint.', ar: 'كلّ اسمٍ إمّا مذكَّرٌ وإمّا مؤنَّثٌ.' },
    {
      en: 'Most feminine words end in ـَة (tāʾ marbūṭa), said -a.',
      sv: 'De flesta feminina ord slutar på ـَة (tāʾ marbūṭa), som uttalas -a.',
      ar: 'أكثرُ الكلماتِ المؤنَّثةِ تنتهي بالتاءِ المربوطةِ ـَة.',
    },
    {
      en: 'Add ـَة to make many words feminine: طَالِبٌ → طَالِبَةٌ.',
      sv: 'Lägg till ـَة för att göra många ord feminina: طَالِبٌ → طَالِبَةٌ.',
      ar: 'نُضيفُ ـَة لتأنيثِ كثيرٍ من الكلماتِ: طَالِبٌ ← طَالِبَةٌ.',
    },
    {
      en: 'An adjective comes after its noun and matches it: سَيَّارَةٌ كَبِيرَةٌ.',
      sv: 'Adjektivet kommer efter substantivet och böjs efter det: سَيَّارَةٌ كَبِيرَةٌ.',
      ar: 'الصفةُ تأتي بعدَ الموصوفِ وتطابقُه: سَيَّارَةٌ كَبِيرَةٌ.',
    },
  ],
  examples: [
    ex('طَالِبٌ', 'ṭālib', 'student (man)', 'student (man)'),
    ex('طَالِبَةٌ', 'ṭāliba', 'student (woman)', 'student (kvinna)'),
    ex('مُعَلِّمٌ', 'muʿallim', 'teacher (man)', 'lärare (man)'),
    ex('مُعَلِّمَةٌ', 'muʿallima', 'teacher (woman)', 'lärare (kvinna)'),
    ex('بَيْتٌ كَبِيرٌ', 'baytun kabīr', 'a big house', 'ett stort hus'),
    ex('سَيَّارَةٌ كَبِيرَةٌ', 'sayyāratun kabīra', 'a big car', 'en stor bil'),
  ],
  exercises: [
    { prompt: P.feminine, show: 'مُعَلِّمٌ', options: ['مُعَلِّمَةٌ', 'مُعَلِّمٌ', 'مُعَلِّمُونَ'] },
    { prompt: P.feminine, show: 'طَالِبٌ', options: ['طَالِبَةٌ', 'طُلَّابٌ', 'طَالِبَانِ'] },
    { prompt: P.complete, show: 'سَيَّارَةٌ …', options: ['جَمِيلَةٌ', 'جَمِيلٌ'] },
    { prompt: P.complete, show: 'بَيْتٌ …', options: ['كَبِيرٌ', 'كَبِيرَةٌ'] },
    { prompt: P.gender, show: 'مَدْرَسَةٌ', options: [FEM, MASC] },
    { prompt: P.gender, show: 'قَلَمٌ', options: [MASC, FEM] },
    { prompt: P.complete, show: 'الطَّالِبَةُ …', options: ['ذَكِيَّةٌ', 'ذَكِيٌّ'] },
  ],
};

const ENDINGS: Topic = {
  id: 'pronoun-endings',
  group: 'grammar',
  title: { en: 'My, your, his: pronoun endings', sv: 'Min, din, hans: pronomenändelser', ar: 'الضمائر المتّصلة' },
  objective: { en: 'Say whose something is with a short ending.', sv: 'Säga vems något är med en kort ändelse.', ar: 'أن تعبّر عن الملكيّة بضميرٍ متّصل.' },
  rules: [
    {
      en: 'To say “my, your, his…”, add a short ending to the noun.',
      sv: 'För att säga ”min, din, hans …” lägger man till en kort ändelse på substantivet.',
      ar: 'للتعبيرِ عن الملكيّةِ نُضيفُ ضميراً متّصلاً في آخرِ الاسمِ.',
    },
    {
      en: 'ـِي my · ـُكَ your (man) · ـُكِ your (woman) · ـُهُ his · ـُهَا her · ـُنَا our',
      sv: 'ـِي min · ـُكَ din (man) · ـُكِ din (kvinna) · ـُهُ hans · ـُهَا hennes · ـُنَا vår',
      ar: 'ـِي للمتكلّم · ـُكَ للمخاطَب · ـُكِ للمخاطَبة · ـُهُ للغائب · ـُهَا للغائبة · ـُنَا للمتكلّمين',
    },
    {
      en: 'A word in ـَة writes it as ـَت before the ending: سَيَّارَةٌ → سَيَّارَتِي.',
      sv: 'Ett ord på ـَة skriver den som ـَت före ändelsen: سَيَّارَةٌ → سَيَّارَتِي.',
      ar: 'التاءُ المربوطةُ تُكتَبُ مفتوحةً قبلَ الضميرِ: سَيَّارَةٌ ← سَيَّارَتِي.',
    },
  ],
  examples: [
    ex('كِتَابِي', 'kitābī', 'my book', 'min bok'),
    ex('كِتَابُكَ', 'kitābuka', 'your book (to a man)', 'din bok (till en man)'),
    ex('كِتَابُكِ', 'kitābuki', 'your book (to a woman)', 'din bok (till en kvinna)'),
    ex('كِتَابُهُ', 'kitābuhu', 'his book', 'hans bok'),
    ex('كِتَابُهَا', 'kitābuhā', 'her book', 'hennes bok'),
    ex('كِتَابُنَا', 'kitābunā', 'our book', 'vår bok'),
    ex('سَيَّارَتِي', 'sayyāratī', 'my car', 'min bil'),
  ],
  exercises: [
    { prompt: P.howSay, show: gl('her book', 'hennes bok'), options: ['كِتَابُهَا', 'كِتَابُهُ', 'كِتَابِي', 'كِتَابُنَا'] },
    { prompt: P.howSay, show: gl('my car', 'min bil'), options: ['سَيَّارَتِي', 'سَيَّارَتُهُ', 'سَيَّارَتُكَ'] },
    { prompt: P.howSay, show: gl('our house', 'vårt hus'), options: ['بَيْتُنَا', 'بَيْتِي', 'بَيْتُهَا'] },
    {
      prompt: P.means,
      show: 'بَيْتُكِ',
      options: [gl('your house (to a woman)', 'ditt hus (till en kvinna)'), gl('your house (to a man)', 'ditt hus (till en man)'), gl('his house', 'hans hus')],
    },
    { prompt: P.means, show: 'كِتَابُهُ', options: [gl('his book', 'hans bok'), gl('her book', 'hennes bok'), gl('my book', 'min bok')] },
    { prompt: P.howSay, show: gl('her car', 'hennes bil'), options: ['سَيَّارَتُهَا', 'سَيَّارَتُهُ', 'سَيَّارَتُنَا'] },
  ],
};

const SUN_MOON: Topic = {
  id: 'sun-moon',
  group: 'grammar',
  title: { en: '“al-” and the sun letters', sv: '”al-” och solbokstäverna', ar: 'اللام الشمسيّة والقمريّة' },
  objective: { en: 'Say “the” correctly before every letter.', sv: 'Säga bestämd form rätt före varje bokstav.', ar: 'أن تنطق «ال» نطقاً صحيحاً.' },
  rules: [
    {
      en: 'اَلْ (al-) means “the”. It is joined to the word: بَيْتٌ a house → اَلْبَيْتُ the house.',
      sv: 'اَلْ (al-) betyder bestämd form och skrivs ihop med ordet: بَيْتٌ ett hus → اَلْبَيْتُ huset.',
      ar: '«ال» أداةُ التعريفِ، وتُكتَبُ متّصلةً بالكلمةِ: بَيْتٌ ← اَلْبَيْتُ.',
    },
    {
      en: 'Before a moon letter you say the l: اَلْقَمَرُ al-qamar.',
      sv: 'Före en månbokstav uttalas l: اَلْقَمَرُ al-qamar.',
      ar: 'مع الحرفِ القمريِّ تُنطَقُ اللامُ: اَلْقَمَرُ.',
    },
    {
      en: 'Before a sun letter the l is silent and the next letter is doubled: اَلشَّمْسُ ash-shams.',
      sv: 'Före en solbokstav hörs inte l och nästa bokstav blir dubbel: اَلشَّمْسُ ash-shams.',
      ar: 'مع الحرفِ الشمسيِّ لا تُنطَقُ اللامُ ويُشدَّدُ الحرفُ الذي بعدَها: اَلشَّمْسُ.',
    },
    {
      en: 'The sun letters: ت ث د ذ ر ز س ش ص ض ط ظ ل ن. All other letters are moon letters.',
      sv: 'Solbokstäverna: ت ث د ذ ر ز س ش ص ض ط ظ ل ن. Alla andra är månbokstäver.',
      ar: 'الحروفُ الشمسيّةُ: ت ث د ذ ر ز س ش ص ض ط ظ ل ن، والباقي حروفٌ قمريّةٌ.',
    },
  ],
  examples: [
    ex('اَلشَّمْسُ', 'ash-shams', 'the sun', 'solen'),
    ex('اَلْقَمَرُ', 'al-qamar', 'the moon', 'månen'),
    ex('اَلسُّوقُ', 'as-sūq', 'the market', 'marknaden'),
    ex('اَلْبَابُ', 'al-bāb', 'the door', 'dörren'),
    ex('اَلنُّورُ', 'an-nūr', 'the light', 'ljuset'),
    ex('اَلْكِتَابُ', 'al-kitāb', 'the book', 'boken'),
    ex('اَلرَّجُلُ', 'ar-rajul', 'the man', 'mannen'),
    ex('اَلْوَلَدُ', 'al-walad', 'the boy', 'pojken'),
  ],
  exercises: [
    { prompt: P.addAl, show: 'سَيَّارَةٌ', options: [latin('as-sayyāra'), latin('al-sayyāra')] },
    { prompt: P.addAl, show: 'قَلَمٌ', options: [latin('al-qalam'), latin('aq-qalam')] },
    { prompt: P.addAl, show: 'دَرْسٌ', options: [latin('ad-dars'), latin('al-dars')] },
    { prompt: P.addAl, show: 'بَيْتٌ', options: [latin('al-bayt'), latin('ab-bayt')] },
    { prompt: P.addAl, show: 'تُفَّاحٌ', options: [latin('at-tuffāḥ'), latin('al-tuffāḥ')] },
    { prompt: P.addAl, show: 'نَافِذَةٌ', options: [latin('an-nāfidha'), latin('al-nāfidha')] },
    { prompt: P.sunMoon, show: 'مَدْرَسَةٌ', options: [MOON, SUN] },
    { prompt: P.sunMoon, show: 'شَايٌ', options: [SUN, MOON] },
  ],
};

const NUMBER_FORMS: Topic = {
  id: 'dual-plural',
  group: 'grammar',
  title: { en: 'One, two, many', sv: 'En, två, många', ar: 'المفرد والمثنّى والجمع' },
  objective: { en: 'Make the dual and the plural.', sv: 'Bilda dualis och plural.', ar: 'أن تصوغ المثنّى والجمع.' },
  rules: [
    {
      en: 'Arabic has a form for exactly two, the dual: add ـَانِ. كِتَابٌ → كِتَابَانِ two books.',
      sv: 'Arabiskan har en form för exakt två, dualis: lägg till ـَانِ. كِتَابٌ → كِتَابَانِ två böcker.',
      ar: 'للاثنينِ صيغةٌ خاصّةٌ هي المثنّى: نُضيفُ ـَانِ. كِتَابٌ ← كِتَابَانِ.',
    },
    {
      en: 'A word in ـَة gets a ت: سَيَّارَةٌ → سَيَّارَتَانِ.',
      sv: 'Ett ord på ـَة får ett ت: سَيَّارَةٌ → سَيَّارَتَانِ.',
      ar: 'التاءُ المربوطةُ تصيرُ تاءً مفتوحةً: سَيَّارَةٌ ← سَيَّارَتَانِ.',
    },
    {
      en: 'Several men: add ـُونَ (مُعَلِّمُونَ). Several women: change ـَة to ـَات (مُعَلِّمَاتٌ).',
      sv: 'Flera män: lägg till ـُونَ (مُعَلِّمُونَ). Flera kvinnor: byt ـَة mot ـَات (مُعَلِّمَاتٌ).',
      ar: 'جمعُ المذكّرِ السالمُ بـ ـُونَ (مُعَلِّمُونَ)، وجمعُ المؤنّثِ السالمُ بـ ـَات (مُعَلِّمَاتٌ).',
    },
    {
      en: 'Many plurals change the inside of the word: كِتَابٌ → كُتُبٌ. Learn them with the word.',
      sv: 'Många plural ändrar ordet inuti: كِتَابٌ → كُتُبٌ. Lär dig dem tillsammans med ordet.',
      ar: 'جموعٌ كثيرةٌ تتغيّرُ فيها بنيةُ الكلمةِ (جمعُ التكسيرِ): كِتَابٌ ← كُتُبٌ. احفظْها مع المفردِ.',
    },
  ],
  examples: [
    ex('كِتَابٌ', 'kitāb', 'a book', 'en bok'),
    ex('كِتَابَانِ', 'kitābān', 'two books', 'två böcker'),
    ex('كُتُبٌ', 'kutub', 'books', 'böcker'),
    ex('مُعَلِّمَانِ', 'muʿallimān', 'two teachers', 'två lärare'),
    ex('مُعَلِّمُونَ', 'muʿallimūn', 'teachers (men)', 'lärare (män)'),
    ex('مُعَلِّمَاتٌ', 'muʿallimāt', 'teachers (women)', 'lärare (kvinnor)'),
    ex('أَوْلَادٌ', 'awlād', 'boys, children', 'pojkar, barn'),
  ],
  exercises: [
    { prompt: P.howSay, show: gl('two books', 'två böcker'), options: ['كِتَابَانِ', 'كُتُبٌ', 'كِتَابٌ'] },
    { prompt: P.howSay, show: gl('two cars', 'två bilar'), options: ['سَيَّارَتَانِ', 'سَيَّارَاتٌ', 'سَيَّارَةٌ'] },
    { prompt: P.howSay, show: gl('teachers (women)', 'lärare (kvinnor)'), options: ['مُعَلِّمَاتٌ', 'مُعَلِّمُونَ', 'مُعَلِّمَتَانِ'] },
    { prompt: P.howSay, show: gl('engineers (men)', 'ingenjörer (män)'), options: ['مُهَنْدِسُونَ', 'مُهَنْدِسَاتٌ', 'مُهَنْدِسَانِ'] },
    { prompt: P.means, show: 'أَوْلَادٌ', options: [gl('boys, children', 'pojkar, barn'), gl('two boys', 'två pojkar'), gl('a boy', 'en pojke')] },
    { prompt: P.means, show: 'كُتُبٌ', options: [gl('books', 'böcker'), gl('two books', 'två böcker'), gl('a book', 'en bok')] },
  ],
};

/* ---------- Numbers, time and dates ---------- */

const NUMBERS: Topic = {
  id: 'numbers',
  group: 'numbers',
  title: { en: 'Numbers 1–100', sv: 'Talen 1–100', ar: 'الأعداد ١–١٠٠' },
  objective: { en: 'Read and say any number up to 100.', sv: 'Läsa och säga alla tal upp till 100.', ar: 'أن تقرأ وتقول أيّ عددٍ حتى المئة.' },
  rules: [
    {
      en: '11 and 12: أَحَدَ عَشَرَ, اثْنَا عَشَرَ. 13–19 are two words: ثَلَاثَةَ عَشَرَ 13.',
      sv: '11 och 12: أَحَدَ عَشَرَ, اثْنَا عَشَرَ. 13–19 är två ord: ثَلَاثَةَ عَشَرَ 13.',
      ar: '١١ و١٢: أَحَدَ عَشَرَ، اثْنَا عَشَرَ. ومن ١٣ إلى ١٩ كلمتان: ثَلَاثَةَ عَشَرَ.',
    },
    {
      en: 'The tens end in ـُونَ: عِشْرُونَ 20, ثَلَاثُونَ 30 … تِسْعُونَ 90, and مِئَةٌ 100.',
      sv: 'Tiotalen slutar på ـُونَ: عِشْرُونَ 20, ثَلَاثُونَ 30 … تِسْعُونَ 90, och مِئَةٌ 100.',
      ar: 'العقودُ تنتهي بـ ـُونَ: عِشْرُونَ، ثَلَاثُونَ … تِسْعُونَ، ثمّ مِئَةٌ.',
    },
    {
      en: '21–99: say the unit first, then وَ (and), then the ten: وَاحِدٌ وَعِشْرُونَ = 21, “one and twenty”.',
      sv: '21–99: säg entalet först, sedan وَ (och), sedan tiotalet: وَاحِدٌ وَعِشْرُونَ = 21, ”en och tjugo”.',
      ar: 'من ٢١ إلى ٩٩: نقولُ الآحادَ أوّلاً ثمّ وَ ثمّ العقدَ: وَاحِدٌ وَعِشْرُونَ.',
    },
    {
      en: 'Arabic digits: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. Numbers are written left to right, like 47 = ٤٧.',
      sv: 'Arabiska siffror: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. Tal skrivs från vänster till höger, som 47 = ٤٧.',
      ar: 'الأرقامُ: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩، وتُكتَبُ الأعدادُ من اليسارِ إلى اليمينِ: ٤٧.',
    },
  ],
  examples: [],
  exercises: [],
  drill: 'numbers',
};

const TIME: Topic = {
  id: 'time',
  group: 'numbers',
  title: { en: 'Telling the time', sv: 'Klockan', ar: 'الساعة' },
  objective: { en: 'Ask and say what time it is.', sv: 'Fråga och säga vad klockan är.', ar: 'أن تسأل عن الوقت وتقوله.' },
  rules: [
    { en: 'Ask: كَمِ السَّاعَةُ؟ What time is it?', sv: 'Fråga: كَمِ السَّاعَةُ؟ Vad är klockan?', ar: 'نسألُ: كَمِ السَّاعَةُ؟' },
    {
      en: 'Answer with السَّاعَةُ and the hour as “the first, the second…”: السَّاعَةُ الثَّالِثَةُ = three o’clock. One o’clock is السَّاعَةُ الْوَاحِدَةُ.',
      sv: 'Svara med السَّاعَةُ och timmen som ”den första, den andra …”: السَّاعَةُ الثَّالِثَةُ = klockan tre. Klockan ett är السَّاعَةُ الْوَاحِدَةُ.',
      ar: 'نُجيبُ بـ السَّاعَةُ ثمّ العددِ الترتيبيِّ: السَّاعَةُ الثَّالِثَةُ. وللواحدةِ: السَّاعَةُ الْوَاحِدَةُ.',
    },
    {
      en: 'Add وَالرُّبْعُ (quarter past), وَالنِّصْفُ (half past). Quarter to: the next hour + إِلَّا رُبْعًا.',
      sv: 'Lägg till وَالرُّبْعُ (kvart över), وَالنِّصْفُ (halv, 30 över). Kvart i: nästa timme + إِلَّا رُبْعًا.',
      ar: 'نُضيفُ وَالرُّبْعُ أو وَالنِّصْفُ، ولربعٍ قبلَ الساعةِ: الساعةُ التاليةُ + إِلَّا رُبْعًا.',
    },
  ],
  examples: [],
  exercises: [],
  drill: 'time',
};

const DAYS: Topic = {
  id: 'days',
  group: 'numbers',
  title: { en: 'Days of the week', sv: 'Veckodagarna', ar: 'أيّام الأسبوع' },
  objective: { en: 'Name the seven days.', sv: 'Säga veckans sju dagar.', ar: 'أن تسمّي أيّام الأسبوع السبعة.' },
  rules: [
    {
      en: 'Most day names come from numbers: اَلْأَحَدُ “the first” (Sunday), اَلِاثْنَيْنِ “the second” (Monday)…',
      sv: 'De flesta dagnamn kommer från tal: اَلْأَحَدُ ”den första” (söndag), اَلِاثْنَيْنِ ”den andra” (måndag) …',
      ar: 'أكثرُ أسماءِ الأيّامِ مأخوذةٌ من الأعدادِ: الأحدُ من واحد، والاثنينِ من اثنين…',
    },
    {
      en: '“On Friday” is يَوْمَ الْجُمُعَةِ. In many Arab countries Friday is the day off.',
      sv: '”På fredag” är يَوْمَ الْجُمُعَةِ. I många arabländer är fredag ledig dag.',
      ar: 'نقولُ: يَوْمَ الْجُمُعَةِ. والجمعةُ عطلةٌ في كثيرٍ من البلدانِ العربيّةِ.',
    },
  ],
  examples: [
    ex('اَلْأَحَدُ', 'al-aḥad', 'Sunday', 'söndag'),
    ex('اَلِاثْنَيْنِ', 'al-ithnayn', 'Monday', 'måndag'),
    ex('اَلثُّلَاثَاءُ', 'ath-thulāthāʾ', 'Tuesday', 'tisdag'),
    ex('اَلْأَرْبِعَاءُ', 'al-arbiʿāʾ', 'Wednesday', 'onsdag'),
    ex('اَلْخَمِيسُ', 'al-khamīs', 'Thursday', 'torsdag'),
    ex('اَلْجُمُعَةُ', 'al-jumuʿa', 'Friday', 'fredag'),
    ex('اَلسَّبْتُ', 'as-sabt', 'Saturday', 'lördag'),
    ex('يَوْمٌ', 'yawm', 'day', 'dag'),
    ex('أُسْبُوعٌ', 'usbūʿ', 'week', 'vecka'),
  ],
  exercises: [],
  drill: 'vocab',
};

const MONTHS: Topic = {
  id: 'months',
  group: 'numbers',
  title: { en: 'Months of the year', sv: 'Årets månader', ar: 'أشهر السنة' },
  objective: { en: 'Name the twelve months in both sets of names.', sv: 'Säga de tolv månaderna med båda namnen.', ar: 'أن تسمّي الأشهر الاثني عشر بالتسميتين.' },
  rules: [
    {
      en: 'There are two sets of month names. Both are correct Standard Arabic.',
      sv: 'Det finns två uppsättningar månadsnamn. Båda är korrekt standardarabiska.',
      ar: 'للأشهرِ تسميتانِ، وكلتاهما فصيحةٌ.',
    },
    {
      en: 'Egypt, North Africa and the Gulf say يَنَايِرُ، فِبْرَايِرُ… (like January, February).',
      sv: 'Egypten, Nordafrika och Gulfen säger يَنَايِرُ، فِبْرَايِرُ … (som januari, februari).',
      ar: 'في مصرَ والمغربِ العربيِّ والخليجِ: يَنَايِرُ، فِبْرَايِرُ…',
    },
    {
      en: 'Syria, Lebanon, Jordan, Palestine and Iraq say كَانُونُ الثَّانِي، شُبَاطُ…',
      sv: 'Syrien, Libanon, Jordanien, Palestina och Irak säger كَانُونُ الثَّانِي، شُبَاطُ …',
      ar: 'في سوريا ولبنانَ والأردنِّ وفلسطينَ والعراقِ: كَانُونُ الثَّانِي، شُبَاطُ…',
    },
  ],
  examples: [
    ex('يَنَايِرُ / كَانُونُ الثَّانِي', 'yanāyir / kānūn ath-thānī', 'January', 'januari'),
    ex('فِبْرَايِرُ / شُبَاطُ', 'fibrāyir / shubāṭ', 'February', 'februari'),
    ex('مَارِسُ / آذَارُ', 'māris / ādhār', 'March', 'mars'),
    ex('أَبْرِيلُ / نَيْسَانُ', 'abrīl / naysān', 'April', 'april'),
    ex('مَايُو / أَيَّارُ', 'māyū / ayyār', 'May', 'maj'),
    ex('يُونْيُو / حَزِيرَانُ', 'yūnyū / ḥazīrān', 'June', 'juni'),
    ex('يُولْيُو / تَمُّوزُ', 'yūlyū / tammūz', 'July', 'juli'),
    ex('أُغُسْطُسُ / آبُ', 'ughusṭus / āb', 'August', 'augusti'),
    ex('سِبْتَمْبَرُ / أَيْلُولُ', 'sibtambar / aylūl', 'September', 'september'),
    ex('أُكْتُوبَرُ / تِشْرِينُ الْأَوَّلُ', 'uktūbar / tishrīn al-awwal', 'October', 'oktober'),
    ex('نُوفَمْبَرُ / تِشْرِينُ الثَّانِي', 'nūfambar / tishrīn ath-thānī', 'November', 'november'),
    ex('دِيسَمْبَرُ / كَانُونُ الْأَوَّلُ', 'dīsambar / kānūn al-awwal', 'December', 'december'),
    ex('شَهْرٌ', 'shahr', 'month', 'månad'),
    ex('سَنَةٌ', 'sana', 'year', 'år'),
  ],
  exercises: [],
  drill: 'vocab',
};

export const TOPICS: Topic[] = [GENDER, ENDINGS, SUN_MOON, NUMBER_FORMS, NUMBERS, TIME, DAYS, MONTHS];

export function topicById(id: string) {
  return TOPICS.find((t) => t.id === id);
}

/** Progress id for a finished topic (stored with lessons, like stories). */
export const topicProgressId = (id: string) => `grammar-${id}`;
/** Audio id for an example line (device voice unless a recording exists). */
export const exampleAudioId = (topicId: string, i: number) => `gr-${topicId}.e${i}`;

const NUMBER_EXAMPLES = [11, 13, 20, 21, 35, 48, 100];
const TIME_EXAMPLES: [number, ClockMinute][] = [[1, 0], [3, 0], [4, 15], [6, 30], [8, 45]];

/** The examples to show: written ones, or ones generated for the number and time topics. */
export function topicExamples(topic: Topic): Example[] {
  if (topic.drill === 'numbers') {
    return NUMBER_EXAMPLES.map((n) => ex(numberWord(n), numberLatin(n), `${n} · ${arDigits(n)}`, `${n} · ${arDigits(n)}`));
  }
  if (topic.drill === 'time') {
    return TIME_EXAMPLES.map(([h, m]) => ex(timeWord(h, m), timeLatin(h, m), clock(h, m), clock(h, m)));
  }
  return topic.examples;
}
