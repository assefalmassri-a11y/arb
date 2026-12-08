import type { Lesson, Word, DialogueLine } from './lessons';

/**
 * Lessons 11–20: everyday vocabulary from the curriculum (colours through pronouns).
 * Draft content: needs review by a native Syrian teacher and a Swedish translator.
 */

type Tri = { en: string; sv: string; ar: string };

const w = (id: string, ar: string, latin: string, en: string, sv: string, note?: Tri): Word => ({ id, ar, latin, en, sv, note });
const d = (speaker: 'A' | 'B', ar: string, latin: string, en: string, sv: string): DialogueLine => ({ speaker, ar, latin, en, sv });

const GENDER_NOTE: Tri = {
  en: 'First form to a man, second to a woman.',
  sv: 'Första formen till en man, andra till en kvinna.',
  ar: 'الأولى للمذكر والتانية للمؤنث.',
};

/** `number` is assigned from the lesson's position in LESSONS. */
const lesson = (
  slug: string,
  minutes: number,
  title: Tri,
  objective: Tri,
  words: Word[],
  dialogue?: DialogueLine[],
): Lesson => ({ id: `l-${slug}`, number: 0, kind: 'phrases', minutes, title, objective, words, dialogue });

/** Moved to sit right after the letters, at the user's request. */
export const PRONOUNS_LESSON: Lesson = lesson(
    'pronouns',
    6,
    { en: 'I, you, he, she', sv: 'Jag, du, han, hon', ar: 'الضمائر' },
    { en: 'Use the personal pronouns.', sv: 'Använda personliga pronomen.', ar: 'تستعمل الضمائر.' },
    [
      w('p-i', 'أنا', 'ana', 'I', 'jag'),
      w('p-you-m', 'إنت', 'inte', 'you (to a man)', 'du (till en man)'),
      w('p-you-f', 'إنتي', 'inti', 'you (to a woman)', 'du (till en kvinna)'),
      w('p-he', 'هو', 'huwwe', 'he', 'han'),
      w('p-she', 'هي', 'hiyye', 'she', 'hon'),
      w('p-we', 'نحنا', 'neḥna', 'we', 'vi'),
      w('p-you-pl', 'إنتو', 'intu', 'you (plural)', 'ni'),
      w('p-they', 'هنن', 'hinne', 'they', 'de'),
    ],
  );

export const LEVEL1_LESSONS: Lesson[] = [
  lesson(
    'colours',
    5,
    { en: 'Colours', sv: 'Färger', ar: 'الألوان' },
    { en: 'Name six basic colours.', sv: 'Säga sex vanliga färger.', ar: 'تسمّي ست ألوان أساسية.' },
    [
      w('c-red', 'أحمر', 'aḥmar', 'red', 'röd'),
      w('c-blue', 'أزرق', 'azraʾ', 'blue', 'blå'),
      w('c-green', 'أخضر', 'akhḍar', 'green', 'grön'),
      w('c-yellow', 'أصفر', 'aṣfar', 'yellow', 'gul'),
      w('c-white', 'أبيض', 'abyaḍ', 'white', 'vit'),
      w('c-black', 'أسود', 'aswad', 'black', 'svart'),
    ],
    [
      d('A', 'شو لون سيارتك؟', 'shū lōn sayyārtak?', 'What colour is your car?', 'Vilken färg har din bil?'),
      d('B', 'سيارتي بيضا.', 'sayyārti bēḍa.', 'My car is white.', 'Min bil är vit.'),
    ],
  ),
  lesson(
    'family',
    6,
    { en: 'Family', sv: 'Familjen', ar: 'العيلة' },
    { en: 'Talk about the people in your family.', sv: 'Prata om personerna i din familj.', ar: 'تحكي عن ناس عيلتك.' },
    [
      w('f-family', 'عيلة', 'ʿēle', 'family', 'familj'),
      w('f-mum', 'ماما', 'māma', 'mum', 'mamma'),
      w('f-dad', 'بابا', 'bāba', 'dad', 'pappa'),
      w('f-brother', 'أخي', 'akhi', 'my brother', 'min bror', {
        en: 'You will also hear خيّي khayyi.',
        sv: 'Man hör också خيّي khayyi.',
        ar: 'كمان بتسمع «خيّي».',
      }),
      w('f-sister', 'أختي', 'ukhti', 'my sister', 'min syster'),
      w('f-son', 'ابني', 'ibni', 'my son', 'min son'),
      w('f-daughter', 'بنتي', 'binti', 'my daughter', 'min dotter'),
    ],
    [
      d('A', 'هاد مين؟', 'hād mīn?', 'Who is this?', 'Vem är det här?'),
      d('B', 'هاد أخي، وهاي أختي.', 'hād akhi, w hāy ukhti.', 'This is my brother, and this is my sister.', 'Det här är min bror och det här är min syster.'),
    ],
  ),
  lesson(
    'animals',
    5,
    { en: 'Animals', sv: 'Djur', ar: 'الحيوانات' },
    { en: 'Name common animals.', sv: 'Säga vanliga djur.', ar: 'تسمّي حيوانات معروفة.' },
    [
      w('a-cat', 'بسّة', 'bisse', 'cat', 'katt'),
      w('a-dog', 'كلب', 'kalb', 'dog', 'hund'),
      w('a-bird', 'عصفور', 'ʿaṣfūr', 'bird', 'fågel'),
      w('a-horse', 'حصان', 'ḥṣān', 'horse', 'häst'),
      w('a-fish', 'سمكة', 'samake', 'fish', 'fisk'),
      w('a-cow', 'بقرة', 'baʾara', 'cow', 'ko'),
    ],
  ),
  lesson(
    'fruit-veg',
    5,
    { en: 'Fruit and vegetables', sv: 'Frukt och grönsaker', ar: 'الفواكه والخضرة' },
    { en: 'Name fruit and vegetables at the market.', sv: 'Säga frukt och grönsaker på marknaden.', ar: 'تسمّي فواكه وخضرة بالسوق.' },
    [
      w('fv-apple', 'تفاحة', 'tuffāḥa', 'apple', 'äpple'),
      w('fv-banana', 'موزة', 'mōze', 'banana', 'banan'),
      w('fv-orange', 'برتقانة', 'burtʾāne', 'orange', 'apelsin'),
      w('fv-tomato', 'بندورة', 'banadōra', 'tomato', 'tomat'),
      w('fv-cucumber', 'خيارة', 'khyāra', 'cucumber', 'gurka'),
      w('fv-potato', 'بطاطا', 'baṭāṭa', 'potato', 'potatis'),
    ],
  ),
  lesson(
    'food-drink',
    6,
    { en: 'Food and drink', sv: 'Mat och dryck', ar: 'الأكل والشرب' },
    { en: 'Name everyday food and drinks.', sv: 'Säga vardaglig mat och dryck.', ar: 'تسمّي أكل وشرب يومي.' },
    [
      w('fd-bread', 'خبز', 'khebez', 'bread', 'bröd'),
      w('fd-water', 'مي', 'mayy', 'water', 'vatten'),
      w('fd-coffee', 'قهوة', 'ʾahwe', 'coffee', 'kaffe'),
      w('fd-tea', 'شاي', 'shāy', 'tea', 'te'),
      w('fd-milk', 'حليب', 'ḥalīb', 'milk', 'mjölk'),
      w('fd-cheese', 'جبنة', 'jebne', 'cheese', 'ost'),
      w('fd-olives', 'زيتون', 'zētūn', 'olives', 'oliver'),
    ],
  ),
  lesson(
    'want',
    6,
    { en: 'I want, I don’t want', sv: 'Jag vill, jag vill inte', ar: 'بدي وما بدي' },
    { en: 'Ask for something and say no politely.', sv: 'Be om något och tacka nej artigt.', ar: 'تطلب شي وتقول لأ بلطف.' },
    [
      w('wt-want', 'بدي', 'baddi', 'I want', 'jag vill'),
      w('wt-dontwant', 'ما بدي', 'ma baddi', 'I don’t want', 'jag vill inte'),
      w('wt-youwant', 'بدك؟', 'baddak? / baddek?', 'Do you want?', 'Vill du?', GENDER_NOTE),
      w('wt-what', 'شو بدك؟', 'shū baddak? / baddek?', 'What do you want?', 'Vad vill du ha?', GENDER_NOTE),
      w('wt-glass', 'كاسة مي', 'kāset mayy', 'a glass of water', 'ett glas vatten'),
      w('wt-cup', 'فنجان قهوة', 'fenjān ʾahwe', 'a cup of coffee', 'en kopp kaffe'),
    ],
    [
      d('A', 'شو بدك؟ قهوة؟', 'shū baddak? ʾahwe?', 'What would you like? Coffee?', 'Vad vill du ha? Kaffe?'),
      d('B', 'لأ شكراً، ما بدي قهوة.', 'laʾ shukran, ma baddi ʾahwe.', 'No thanks, I don’t want coffee.', 'Nej tack, jag vill inte ha kaffe.'),
      d('B', 'بدي كاسة مي لو سمحت.', 'baddi kāset mayy law samaḥt.', 'I’d like a glass of water, please.', 'Jag vill ha ett glas vatten, tack.'),
    ],
  ),
  lesson(
    'house',
    5,
    { en: 'The house', sv: 'Huset', ar: 'البيت' },
    { en: 'Name the rooms and things at home.', sv: 'Säga rum och saker hemma.', ar: 'تسمّي غرف البيت وأغراضه.' },
    [
      w('h-house', 'بيت', 'bēt', 'house, home', 'hus, hem'),
      w('h-room', 'غرفة', 'ghurfe', 'room', 'rum'),
      w('h-door', 'باب', 'bāb', 'door', 'dörr'),
      w('h-window', 'شبّاك', 'shubbāk', 'window', 'fönster'),
      w('h-kitchen', 'مطبخ', 'maṭbakh', 'kitchen', 'kök'),
      w('h-bathroom', 'حمّام', 'ḥammām', 'bathroom', 'badrum'),
      w('h-bed', 'تخت', 'takht', 'bed', 'säng'),
    ],
  ),
  lesson(
    'body-clothes',
    6,
    { en: 'Body and clothes', sv: 'Kroppen och kläder', ar: 'الجسم والتياب' },
    { en: 'Name parts of the body and clothes.', sv: 'Säga kroppsdelar och kläder.', ar: 'تسمّي أجزاء الجسم والتياب.' },
    [
      w('b-hand', 'إيد', 'īd', 'hand', 'hand'),
      w('b-head', 'راس', 'rās', 'head', 'huvud'),
      w('b-eye', 'عين', 'ʿēn', 'eye', 'öga'),
      w('b-leg', 'إجر', 'ijr', 'leg, foot', 'ben, fot', {
        en: 'Also رجل rijl.',
        sv: 'Även رجل rijl.',
        ar: 'وكمان منقول «رجل».',
      }),
      w('b-shirt', 'قميص', 'ʾamīṣ', 'shirt', 'skjorta'),
      w('b-trousers', 'بنطلون', 'banṭalōn', 'trousers', 'byxor'),
      w('b-shoe', 'صبّاط', 'ṣabbāṭ', 'shoe', 'sko'),
    ],
  ),
  lesson(
    'time',
    6,
    { en: 'Time and days', sv: 'Tid och dagar', ar: 'الوقت والأيام' },
    { en: 'Say today, tomorrow, yesterday and ask the time.', sv: 'Säga idag, imorgon, igår och fråga vad klockan är.', ar: 'تقول اليوم وبكرا ومبارح وتسأل عن الساعة.' },
    [
      w('t-today', 'اليوم', 'il-yōm', 'today', 'idag'),
      w('t-tomorrow', 'بكرا', 'bukra', 'tomorrow', 'imorgon'),
      w('t-yesterday', 'مبارح', 'mbāreḥ', 'yesterday', 'igår'),
      w('t-now', 'هلّق', 'hallaʾ', 'now', 'nu'),
      w('t-morning', 'الصبح', 'iṣ-ṣubḥ', 'the morning', 'morgonen'),
      w('t-evening', 'المسا', 'il-masa', 'the evening', 'kvällen'),
      w('t-whattime', 'قدّيش الساعة؟', 'ʾaddēsh is-sāʿa?', 'What time is it?', 'Vad är klockan?'),
    ],
    [
      d('A', 'قدّيش الساعة هلّق؟', 'ʾaddēsh is-sāʿa hallaʾ?', 'What time is it now?', 'Vad är klockan nu?'),
      d('B', 'الساعة عشرة الصبح.', 'is-sāʿa ʿashra iṣ-ṣubḥ.', 'It’s ten in the morning.', 'Klockan är tio på morgonen.'),
      d('A', 'منشوفك بكرا!', 'menshūfak bukra!', 'See you tomorrow!', 'Vi ses imorgon!'),
    ],
  ),
];

/** Short vowels and other marks (curriculum lesson “vowels and joining”). */
export const MARKS_LESSON: Lesson = lesson(
  'marks',
  7,
  { en: 'Vowel marks', sv: 'Vokaltecken', ar: 'الحركات' },
  {
    en: 'Read the short vowel marks and other small signs.',
    sv: 'Läsa de korta vokaltecknen och andra små tecken.',
    ar: 'تقرا الحركات والإشارات الصغيرة.',
  },
  [
    w('m-fatha', 'بَ', 'ba', 'fatḥa: short a', 'fatḥa: kort a'),
    w('m-damma', 'بُ', 'bu', 'ḍamma: short u', 'ḍamma: kort u'),
    w('m-kasra', 'بِ', 'bi', 'kasra: short i', 'kasra: kort i'),
    w('m-sukun', 'بْ', 'b', 'sukūn: no vowel', 'sukūn: ingen vokal'),
    w('m-shadda', 'بّ', 'bb', 'shadda: double the letter', 'shadda: dubbel bokstav'),
    w('m-taa', 'ـة', '-a / -e', 'tā marbūṭa: feminine ending', 'tā marbūṭa: feminin ändelse'),
    w('m-hamza', 'ء', 'ʾ', 'hamza: a short stop', 'hamza: ett kort stopp'),
    w('m-alif-m', 'ى', 'ā / a', 'alif maqṣūra: final a', 'alif maqṣūra: slut-a'),
  ],
);

export const FIRST_WORDS_LESSON: Lesson = lesson(
  'first-words',
  6,
  { en: 'First words to read', sv: 'Första orden att läsa', ar: 'أول كلمات مقروءة' },
  { en: 'Read short words letter by letter.', sv: 'Läsa korta ord bokstav för bokstav.', ar: 'تقرا كلمات قصيرة حرف حرف.' },
  [
    w('rw-door', 'باب', 'bāb', 'door', 'dörr'),
    w('rw-house', 'بيت', 'bēt', 'house', 'hus'),
    w('rw-book', 'كتاب', 'ktāb', 'book', 'bok'),
    w('rw-water', 'مي', 'mayy', 'water', 'vatten'),
    w('rw-boy', 'ولد', 'walad', 'boy, child', 'pojke, barn'),
    w('rw-girl', 'بنت', 'bint', 'girl', 'flicka'),
  ],
);

export const NUMBERS2_LESSON: Lesson = lesson(
  'numbers-100',
  7,
  { en: 'Numbers 11–100', sv: 'Siffror 11–100', ar: 'الأرقام ١١–١٠٠' },
  { en: 'Count past ten and ask “how many?”.', sv: 'Räkna över tio och fråga ”hur många?”.', ar: 'تعدّ بعد العشرة وتسأل «قدّيش؟».' },
  [
    w('n11', 'حدعش ١١', 'ḥdaʿsh', 'eleven (11)', 'elva (11)'),
    w('n12', 'تنعش ١٢', 'tnaʿsh', 'twelve (12)', 'tolv (12)'),
    w('n15', 'خمسطعش ١٥', 'khamsṭaʿsh', 'fifteen (15)', 'femton (15)'),
    w('n20', 'عشرين ٢٠', 'ʿishrīn', 'twenty (20)', 'tjugo (20)'),
    w('n30', 'تلاتين ٣٠', 'tlātīn', 'thirty (30)', 'trettio (30)'),
    w('n50', 'خمسين ٥٠', 'khamsīn', 'fifty (50)', 'femtio (50)'),
    w('n100', 'مية ١٠٠', 'miyye', 'a hundred (100)', 'hundra (100)'),
    w('n-howmany', 'قدّيش؟', 'ʾaddēsh?', 'how many? how much?', 'hur många? hur mycket?'),
  ],
  [
    d('A', 'قدّيش عمرك؟', 'ʾaddēsh ʿumrak?', 'How old are you?', 'Hur gammal är du?'),
    d('B', 'عمري تلاتين سنة.', 'ʿumri tlātīn sene.', 'I’m thirty years old.', 'Jag är trettio år.'),
  ],
);

export const LEVEL2_LESSONS: Lesson[] = [
  lesson(
    'questions',
    6,
    { en: 'Questions', sv: 'Frågor', ar: 'الأسئلة' },
    { en: 'Ask what, who, where, why, how and when.', sv: 'Fråga vad, vem, var, varför, hur och när.', ar: 'تسأل شو، مين، وين، ليش، كيف، وإيمتى.' },
    [
      w('q-what', 'شو', 'shū', 'what', 'vad'),
      w('q-who', 'مين', 'mīn', 'who', 'vem'),
      w('q-where', 'وين', 'wēn', 'where', 'var'),
      w('q-why', 'ليش', 'lēsh', 'why', 'varför'),
      w('q-how', 'كيف', 'kīf', 'how', 'hur'),
      w('q-when', 'إيمتى', 'ēmta', 'when', 'när'),
    ],
    [
      d('A', 'وين رايح؟', 'wēn rāyeḥ?', 'Where are you going?', 'Vart ska du?'),
      d('B', 'عالسوق. ليش؟', 'ʿas-sūʾ. lēsh?', 'To the market. Why?', 'Till marknaden. Varför?'),
      d('A', 'إيمتى راجع؟', 'ēmta rājeʿ?', 'When are you coming back?', 'När kommer du tillbaka?'),
    ],
  ),
  lesson(
    'possession',
    6,
    { en: 'Mine and yours', sv: 'Min och din', ar: 'الوصف والملكية' },
    { en: 'Say whose something is.', sv: 'Säga vems något är.', ar: 'تقول الشي لمين.' },
    [
      w('pos-mybook', 'كتابي', 'ktābi', 'my book', 'min bok'),
      w('pos-yourbook', 'كتابك', 'ktābak / ktābek', 'your book', 'din bok', GENDER_NOTE),
      w('pos-hisbook', 'كتابو', 'ktābo', 'his book', 'hans bok'),
      w('pos-herbook', 'كتابا', 'ktāba', 'her book', 'hennes bok'),
      w('pos-this-m', 'هاد', 'hād', 'this (masculine)', 'den här (maskulin)'),
      w('pos-this-f', 'هاي', 'hāy', 'this (feminine)', 'den här (feminin)'),
      w('pos-mybag', 'شنتتي', 'shantti', 'my bag', 'min väska', {
        en: 'شنتة shanta “bag”. Spelled شنطة in Standard Arabic.',
        sv: 'شنتة shanta ”väska”. Stavas شنطة på standardarabiska.',
        ar: 'بالفصحى منكتبها «شنطة».',
      }),
    ],
    [
      d('A', 'هاد كتابك؟', 'hād ktābak?', 'Is this your book?', 'Är det här din bok?'),
      d('B', 'إيه، كتابي. وهاي شنتتي.', 'ē, ktābi. w hāy shantti.', 'Yes, it’s my book. And this is my bag.', 'Ja, det är min bok. Och det här är min väska.'),
    ],
  ),
  lesson(
    'market',
    7,
    { en: 'At the market', sv: 'På marknaden', ar: 'بالسوق' },
    { en: 'Ask the price and buy something.', sv: 'Fråga om priset och köpa något.', ar: 'تسأل عن السعر وتشتري شي.' },
    [
      w('mk-howmuch', 'قدّيش حقّو؟', 'ʾaddēsh ḥaʾʾo?', 'How much is it?', 'Hur mycket kostar det?'),
      w('mk-expensive', 'غالي', 'ghāli', 'expensive', 'dyr'),
      w('mk-cheap', 'رخيص', 'rkhīṣ', 'cheap', 'billig'),
      w('mk-kilo', 'كيلو', 'kīlo', 'a kilo', 'ett kilo'),
      w('mk-lira', 'ليرة', 'līra', 'lira (Syrian pound)', 'lira (syriskt pund)'),
      w('mk-give', 'أعطيني', 'aʿṭīni', 'give me', 'ge mig'),
      w('mk-enough', 'بيكفي', 'bikaffi', 'that’s enough', 'det räcker'),
    ],
    [
      d('A', 'قدّيش كيلو البندورة؟', 'ʾaddēsh kīlo il-banadōra?', 'How much is a kilo of tomatoes?', 'Hur mycket kostar ett kilo tomater?'),
      d('B', 'خمسين ليرة.', 'khamsīn līra.', 'Fifty lira.', 'Femtio lira.'),
      d('A', 'غالي! أعطيني نص كيلو.', 'ghāli! aʿṭīni nuṣṣ kīlo.', 'Expensive! Give me half a kilo.', 'Dyrt! Ge mig ett halvt kilo.'),
    ],
  ),
  lesson(
    'restaurant',
    7,
    { en: 'At the restaurant', sv: 'På restaurangen', ar: 'بالمطعم' },
    { en: 'Order food and ask for the bill.', sv: 'Beställa mat och be om notan.', ar: 'تطلب أكل وتطلب الحساب.' },
    [
      w('rs-order', 'بدي اطلب', 'baddi uṭlob', 'I’d like to order', 'jag vill beställa'),
      w('rs-menu', 'المنيو', 'il-menyu', 'the menu', 'menyn'),
      w('rs-bill', 'الحساب لو سمحت', 'il-ḥsāb law samaḥt', 'the bill, please', 'notan, tack'),
      w('rs-tasty', 'طيّب', 'ṭayyeb', 'tasty', 'gott'),
      w('rs-enjoy', 'صحتين', 'ṣaḥtēn', 'enjoy your meal', 'smaklig måltid'),
      w('rs-full', 'شبعت', 'shbeʿt', 'I’m full', 'jag är mätt'),
    ],
    [
      d('A', 'أهلين! شو بتحب تطلب؟', 'ahlēn! shū bitḥebb tuṭlob?', 'Hi! What would you like to order?', 'Hej! Vad vill du beställa?'),
      d('B', 'بدي فلافل وكاسة شاي.', 'baddi falāfel w kāset shāy.', 'I’d like falafel and a glass of tea.', 'Jag vill ha falafel och ett glas te.'),
      d('A', 'صحتين!', 'ṣaḥtēn!', 'Enjoy your meal!', 'Smaklig måltid!'),
      d('B', 'كتير طيّب. الحساب لو سمحت.', 'ktīr ṭayyeb. il-ḥsāb law samaḥt.', 'Very tasty. The bill, please.', 'Mycket gott. Notan, tack.'),
    ],
  ),
  lesson(
    'directions',
    6,
    { en: 'Directions', sv: 'Vägbeskrivning', ar: 'الاتجاهات' },
    { en: 'Ask the way and understand the answer.', sv: 'Fråga efter vägen och förstå svaret.', ar: 'تسأل عن الطريق وتفهم الجواب.' },
    [
      w('dr-station', 'وين المحطة؟', 'wēn il-maḥaṭṭa?', 'Where is the station?', 'Var är stationen?'),
      w('dr-right', 'يمين', 'yamīn', 'right', 'höger'),
      w('dr-left', 'شمال', 'shmāl', 'left', 'vänster'),
      w('dr-straight', 'دغري', 'doghri', 'straight ahead', 'rakt fram'),
      w('dr-near', 'قريب', 'ʾarīb', 'near', 'nära'),
      w('dr-far', 'بعيد', 'bʿīd', 'far', 'långt bort'),
    ],
    [
      d('A', 'لو سمحت، وين المحطة؟', 'law samaḥt, wēn il-maḥaṭṭa?', 'Excuse me, where is the station?', 'Ursäkta, var är stationen?'),
      d('B', 'روح دغري، وبعدين يمين. قريبة.', 'rūḥ doghri, w baʿdēn yamīn. ʾarībe.', 'Go straight, then right. It’s near.', 'Gå rakt fram och sedan höger. Det är nära.'),
    ],
  ),
  lesson(
    'verbs',
    7,
    { en: 'Everyday verbs', sv: 'Vardagliga verb', ar: 'الأفعال اليومية' },
    { en: 'Talk about now, the past and the future.', sv: 'Prata om nu, det förflutna och framtiden.', ar: 'تحكي عن هلق والماضي والمستقبل.' },
    [
      w('v-go', 'بروح', 'brūḥ', 'I go', 'jag går'),
      w('v-went', 'رحت', 'reḥt', 'I went', 'jag gick'),
      w('v-willgo', 'رح روح', 'raḥ rūḥ', 'I will go', 'jag ska gå'),
      w('v-studying', 'عم بدرس', 'ʿam bedros', 'I am studying', 'jag pluggar (just nu)'),
      w('v-eat', 'باكل', 'bākol', 'I eat', 'jag äter'),
      w('v-drink', 'بشرب', 'beshrab', 'I drink', 'jag dricker'),
      w('v-dontknow', 'ما بعرف', 'ma baʿref', 'I don’t know', 'jag vet inte'),
    ],
    [
      d('A', 'شو عم تعمل؟', 'shū ʿam taʿmel?', 'What are you doing?', 'Vad gör du?'),
      d('B', 'عم بدرس عربي. مبارح رحت عالمدرسة.', 'ʿam bedros ʿarabi. mbāreḥ reḥt ʿal-madrase.', 'I’m studying Arabic. Yesterday I went to school.', 'Jag pluggar arabiska. Igår gick jag till skolan.'),
      d('A', 'وبكرا؟', 'w bukra?', 'And tomorrow?', 'Och imorgon?'),
      d('B', 'بكرا رح روح عالشغل.', 'bukra raḥ rūḥ ʿash-shughl.', 'Tomorrow I’ll go to work.', 'Imorgon ska jag gå till jobbet.'),
    ],
  ),
];

/** Lesson 30: a mixed check built from words taught earlier. */
export function reviewLesson(pick: (id: string) => Word): Lesson {
  return lesson(
    'review',
    10,
    { en: 'Review and check', sv: 'Repetition och test', ar: 'مراجعة وتقييم' },
    {
      en: 'Greet, introduce yourself, ask a question and order something.',
      sv: 'Hälsa, presentera dig, ställa en fråga och beställa något.',
      ar: 'تسلّم، تعرّف عن حالك، تسأل، وتطلب شي.',
    },
    ['marhaba', 'ana-ismi', 'shukran', 'wt-want', 'q-where', 'mk-howmuch', 'rs-bill', 'dr-right', 't-tomorrow', 'p-we'].map(pick),
    [
      d('A', 'مرحبا! أنا اسمي سارة. شو اسمك؟', 'marḥaba! ana ismi Sāra. shū ismak?', 'Hello! My name is Sara. What’s your name?', 'Hej! Jag heter Sara. Vad heter du?'),
      d('B', 'أهلين! أنا اسمي مارك. وين المطعم؟', 'ahlēn! ana ismi Mark. wēn il-maṭʿam?', 'Hi! My name is Mark. Where is the restaurant?', 'Hej! Jag heter Mark. Var är restaurangen?'),
      d('A', 'دغري وبعدين شمال.', 'doghri w baʿdēn shmāl.', 'Straight on, then left.', 'Rakt fram och sedan vänster.'),
      d('B', 'شكراً! بدي قهوة، قدّيش حقّا؟', 'shukran! baddi ʾahwe, ʾaddēsh ḥaʾʾa?', 'Thanks! I want a coffee, how much is it?', 'Tack! Jag vill ha en kaffe, vad kostar den?'),
    ],
  );
}
