import { w, d, lesson, type Tri } from './lesson-helpers';
import type { Lesson, Word } from './lessons';

/**
 * Lessons 11–30 in Modern Standard Arabic (Fusha): pronouns, marks, numbers,
 * everyday vocabulary and situations, and the review lesson.
 * Draft content: needs review by an Arabic teacher.
 */

const GENDER_NOTE: Tri = {
  en: 'First form to a man, second to a woman.',
  sv: 'Första formen till en man, andra till en kvinna.',
  ar: 'الأولى للمذكّر والثانية للمؤنّث.',
};

/** Sits right after the letters, at the user's request. */
export const PRONOUNS_LESSON: Lesson = lesson(
  'pronouns',
  6,
  { en: 'I, you, he, she', sv: 'Jag, du, han, hon', ar: 'الضمائر' },
  { en: 'Use the personal pronouns.', sv: 'Använda personliga pronomen.', ar: 'أن تستعمل الضمائر.' },
  [
    w('p-i', 'أنا', 'ana', 'I', 'jag'),
    w('p-you-m', 'أنتَ', 'anta', 'you (to a man)', 'du (till en man)'),
    w('p-you-f', 'أنتِ', 'anti', 'you (to a woman)', 'du (till en kvinna)'),
    w('p-he', 'هو', 'huwa', 'he', 'han'),
    w('p-she', 'هي', 'hiya', 'she', 'hon'),
    w('p-we', 'نحن', 'naḥnu', 'we', 'vi'),
    w('p-you-pl', 'أنتم', 'antum', 'you (plural)', 'ni'),
    w('p-they', 'هم', 'hum', 'they', 'de'),
  ],
);

export const LEVEL1_LESSONS: Lesson[] = [
  lesson(
    'colours',
    5,
    { en: 'Colours', sv: 'Färger', ar: 'الألوان' },
    { en: 'Name six basic colours.', sv: 'Säga sex vanliga färger.', ar: 'أن تسمّي ستة ألوان أساسية.' },
    [
      w('c-red', 'أحمر', 'aḥmar', 'red', 'röd'),
      w('c-blue', 'أزرق', 'azraq', 'blue', 'blå'),
      w('c-green', 'أخضر', 'akhḍar', 'green', 'grön'),
      w('c-yellow', 'أصفر', 'aṣfar', 'yellow', 'gul'),
      w('c-white', 'أبيض', 'abyaḍ', 'white', 'vit'),
      w('c-black', 'أسود', 'aswad', 'black', 'svart'),
    ],
    [
      d('A', 'ما لون سيارتك؟', 'mā lawnu sayyāratika?', 'What colour is your car?', 'Vilken färg har din bil?'),
      d('B', 'سيارتي بيضاء.', 'sayyāratī bayḍāʾ.', 'My car is white.', 'Min bil är vit.'),
    ],
  ),
  lesson(
    'family',
    6,
    { en: 'Family', sv: 'Familjen', ar: 'العائلة' },
    { en: 'Talk about the people in your family.', sv: 'Prata om personerna i din familj.', ar: 'أن تتحدّث عن أفراد عائلتك.' },
    [
      w('f-family', 'عائلة', 'ʿāʾila', 'family', 'familj'),
      w('f-mum', 'أمّ', 'umm', 'mother', 'mor'),
      w('f-dad', 'أب', 'ab', 'father', 'far'),
      w('f-brother', 'أخي', 'akhī', 'my brother', 'min bror'),
      w('f-sister', 'أختي', 'ukhtī', 'my sister', 'min syster'),
      w('f-son', 'ابني', 'ibnī', 'my son', 'min son'),
      w('f-daughter', 'ابنتي', 'ibnatī', 'my daughter', 'min dotter'),
    ],
    [
      d('A', 'من هذا؟', 'man hādhā?', 'Who is this?', 'Vem är det här?'),
      d('B', 'هذا أخي، وهذه أختي.', 'hādhā akhī, wa hādhihi ukhtī.', 'This is my brother, and this is my sister.', 'Det här är min bror och det här är min syster.'),
    ],
  ),
  lesson(
    'animals',
    5,
    { en: 'Animals', sv: 'Djur', ar: 'الحيوانات' },
    { en: 'Name common animals.', sv: 'Säga vanliga djur.', ar: 'أن تسمّي حيوانات مألوفة.' },
    [
      w('a-cat', 'قطّة', 'qiṭṭa', 'cat', 'katt'),
      w('a-dog', 'كلب', 'kalb', 'dog', 'hund'),
      w('a-bird', 'عصفور', 'ʿuṣfūr', 'bird', 'fågel'),
      w('a-horse', 'حصان', 'ḥiṣān', 'horse', 'häst'),
      w('a-fish', 'سمكة', 'samaka', 'fish', 'fisk'),
      w('a-cow', 'بقرة', 'baqara', 'cow', 'ko'),
    ],
  ),
  lesson(
    'fruit-veg',
    5,
    { en: 'Fruit and vegetables', sv: 'Frukt och grönsaker', ar: 'الفواكه والخضروات' },
    { en: 'Name fruit and vegetables at the market.', sv: 'Säga frukt och grönsaker på marknaden.', ar: 'أن تسمّي فواكه وخضروات في السوق.' },
    [
      w('fv-apple', 'تفّاحة', 'tuffāḥa', 'apple', 'äpple'),
      w('fv-banana', 'موزة', 'mawza', 'banana', 'banan'),
      w('fv-orange', 'برتقالة', 'burtuqāla', 'orange', 'apelsin'),
      w('fv-tomato', 'طماطم', 'ṭamāṭim', 'tomatoes', 'tomater'),
      w('fv-cucumber', 'خيار', 'khiyār', 'cucumber', 'gurka'),
      w('fv-potato', 'بطاطس', 'baṭāṭis', 'potatoes', 'potatis'),
    ],
  ),
  lesson(
    'food-drink',
    6,
    { en: 'Food and drink', sv: 'Mat och dryck', ar: 'الطعام والشراب' },
    { en: 'Name everyday food and drinks.', sv: 'Säga vardaglig mat och dryck.', ar: 'أن تسمّي طعاماً وشراباً يومياً.' },
    [
      w('fd-bread', 'خبز', 'khubz', 'bread', 'bröd'),
      w('fd-water', 'ماء', 'māʾ', 'water', 'vatten'),
      w('fd-coffee', 'قهوة', 'qahwa', 'coffee', 'kaffe'),
      w('fd-tea', 'شاي', 'shāy', 'tea', 'te'),
      w('fd-milk', 'حليب', 'ḥalīb', 'milk', 'mjölk'),
      w('fd-cheese', 'جبن', 'jubn', 'cheese', 'ost'),
      w('fd-olives', 'زيتون', 'zaytūn', 'olives', 'oliver'),
    ],
  ),
  lesson(
    'want',
    6,
    { en: 'I want, I don’t want', sv: 'Jag vill, jag vill inte', ar: 'أريد ولا أريد' },
    { en: 'Ask for something and say no politely.', sv: 'Be om något och tacka nej artigt.', ar: 'أن تطلب شيئاً وترفض بلطف.' },
    [
      w('wt-want', 'أريد', 'urīdu', 'I want', 'jag vill'),
      w('wt-dontwant', 'لا أريد', 'lā urīdu', 'I don’t want', 'jag vill inte'),
      w('wt-youwant', 'هل تريد؟', 'hal turīdu? / turīdīna?', 'Do you want?', 'Vill du?', GENDER_NOTE),
      w('wt-what', 'ماذا تريد؟', 'mādhā turīdu? / turīdīna?', 'What do you want?', 'Vad vill du ha?', GENDER_NOTE),
      w('wt-glass', 'كوب ماء', 'kūbu māʾ', 'a glass of water', 'ett glas vatten'),
      w('wt-cup', 'فنجان قهوة', 'finjānu qahwa', 'a cup of coffee', 'en kopp kaffe'),
    ],
    [
      d('A', 'ماذا تريد؟ قهوة؟', 'mādhā turīdu? qahwa?', 'What would you like? Coffee?', 'Vad vill du ha? Kaffe?'),
      d('B', 'لا، شكراً. لا أريد قهوة.', 'lā, shukran. lā urīdu qahwa.', 'No thanks, I don’t want coffee.', 'Nej tack, jag vill inte ha kaffe.'),
      d('B', 'أريد كوب ماء من فضلك.', 'urīdu kūba māʾ min faḍlik.', 'I’d like a glass of water, please.', 'Jag vill ha ett glas vatten, tack.'),
    ],
  ),
  lesson(
    'house',
    5,
    { en: 'The house', sv: 'Huset', ar: 'البيت' },
    { en: 'Name the rooms and things at home.', sv: 'Säga rum och saker hemma.', ar: 'أن تسمّي غرف البيت وأغراضه.' },
    [
      w('h-house', 'بيت', 'bayt', 'house, home', 'hus, hem'),
      w('h-room', 'غرفة', 'ghurfa', 'room', 'rum'),
      w('h-door', 'باب', 'bāb', 'door', 'dörr'),
      w('h-window', 'نافذة', 'nāfidha', 'window', 'fönster'),
      w('h-kitchen', 'مطبخ', 'maṭbakh', 'kitchen', 'kök'),
      w('h-bathroom', 'حمّام', 'ḥammām', 'bathroom', 'badrum'),
      w('h-bed', 'سرير', 'sarīr', 'bed', 'säng'),
    ],
  ),
  lesson(
    'body-clothes',
    6,
    { en: 'Body and clothes', sv: 'Kroppen och kläder', ar: 'الجسم والملابس' },
    { en: 'Name parts of the body and clothes.', sv: 'Säga kroppsdelar och kläder.', ar: 'أن تسمّي أجزاء الجسم والملابس.' },
    [
      w('b-hand', 'يد', 'yad', 'hand', 'hand'),
      w('b-head', 'رأس', 'raʾs', 'head', 'huvud'),
      w('b-eye', 'عين', 'ʿayn', 'eye', 'öga'),
      w('b-leg', 'رِجل', 'rijl', 'leg, foot', 'ben, fot'),
      w('b-shirt', 'قميص', 'qamīṣ', 'shirt', 'skjorta'),
      w('b-trousers', 'بنطال', 'binṭāl', 'trousers', 'byxor'),
      w('b-shoe', 'حذاء', 'ḥidhāʾ', 'shoe', 'sko'),
    ],
  ),
  lesson(
    'time',
    6,
    { en: 'Time and days', sv: 'Tid och dagar', ar: 'الوقت والأيام' },
    { en: 'Say today, tomorrow, yesterday and ask the time.', sv: 'Säga idag, imorgon, igår och fråga vad klockan är.', ar: 'أن تقول اليوم وغداً وأمس وتسأل عن الساعة.' },
    [
      w('t-today', 'اليوم', 'al-yawm', 'today', 'idag'),
      w('t-tomorrow', 'غداً', 'ghadan', 'tomorrow', 'imorgon'),
      w('t-yesterday', 'أمس', 'ams', 'yesterday', 'igår'),
      w('t-now', 'الآن', 'al-ʾān', 'now', 'nu'),
      w('t-morning', 'الصباح', 'aṣ-ṣabāḥ', 'the morning', 'morgonen'),
      w('t-evening', 'المساء', 'al-masāʾ', 'the evening', 'kvällen'),
      w('t-whattime', 'كم الساعة؟', 'kam as-sāʿa?', 'What time is it?', 'Vad är klockan?'),
    ],
    [
      d('A', 'كم الساعة الآن؟', 'kam as-sāʿa al-ʾān?', 'What time is it now?', 'Vad är klockan nu?'),
      d('B', 'الساعة العاشرة صباحاً.', 'as-sāʿa al-ʿāshira ṣabāḥan.', 'It’s ten in the morning.', 'Klockan är tio på morgonen.'),
      d('A', 'أراك غداً!', 'arāka ghadan!', 'See you tomorrow!', 'Vi ses imorgon!'),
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
    ar: 'أن تقرأ الحركات والعلامات الصغيرة.',
  },
  [
    w('m-fatha', 'بَ', 'ba', 'fatḥa: short a', 'fatḥa: kort a'),
    w('m-damma', 'بُ', 'bu', 'ḍamma: short u', 'ḍamma: kort u'),
    w('m-kasra', 'بِ', 'bi', 'kasra: short i', 'kasra: kort i'),
    w('m-sukun', 'بْ', 'b', 'sukūn: no vowel', 'sukūn: ingen vokal'),
    w('m-shadda', 'بّ', 'bb', 'shadda: double the letter', 'shadda: dubbel bokstav'),
    w('m-taa', 'ـة', '-a / -at', 'tā marbūṭa: feminine ending', 'tā marbūṭa: feminin ändelse'),
    w('m-hamza', 'ء', 'ʾ', 'hamza: a short stop', 'hamza: ett kort stopp'),
    w('m-alif-m', 'ى', 'ā / a', 'alif maqṣūra: final a', 'alif maqṣūra: slut-a'),
  ],
);

export const FIRST_WORDS_LESSON: Lesson = lesson(
  'first-words',
  6,
  { en: 'First words to read', sv: 'Första orden att läsa', ar: 'أولى الكلمات المقروءة' },
  { en: 'Read short words letter by letter.', sv: 'Läsa korta ord bokstav för bokstav.', ar: 'أن تقرأ كلمات قصيرة حرفاً حرفاً.' },
  [
    w('rw-door', 'باب', 'bāb', 'door', 'dörr'),
    w('rw-house', 'بيت', 'bayt', 'house', 'hus'),
    w('rw-book', 'كتاب', 'kitāb', 'book', 'bok'),
    w('rw-water', 'ماء', 'māʾ', 'water', 'vatten'),
    w('rw-boy', 'ولد', 'walad', 'boy, child', 'pojke, barn'),
    w('rw-girl', 'بنت', 'bint', 'girl', 'flicka'),
  ],
);

export const NUMBERS2_LESSON: Lesson = lesson(
  'numbers-100',
  7,
  { en: 'Numbers 11–100', sv: 'Siffror 11–100', ar: 'الأرقام ١١–١٠٠' },
  { en: 'Count past ten and ask “how many?”.', sv: 'Räkna över tio och fråga ”hur många?”.', ar: 'أن تعدّ بعد العشرة وتسأل «كم؟».' },
  [
    w('n11', 'أحد عشر ١١', 'aḥada ʿashar', 'eleven (11)', 'elva (11)'),
    w('n12', 'اثنا عشر ١٢', 'ithnā ʿashar', 'twelve (12)', 'tolv (12)'),
    w('n15', 'خمسة عشر ١٥', 'khamsata ʿashar', 'fifteen (15)', 'femton (15)'),
    w('n20', 'عشرون ٢٠', 'ʿishrūn', 'twenty (20)', 'tjugo (20)'),
    w('n30', 'ثلاثون ٣٠', 'thalāthūn', 'thirty (30)', 'trettio (30)'),
    w('n50', 'خمسون ٥٠', 'khamsūn', 'fifty (50)', 'femtio (50)'),
    w('n100', 'مئة ١٠٠', 'miʾa', 'a hundred (100)', 'hundra (100)'),
    w('n-howmany', 'كم؟', 'kam?', 'how many? how much?', 'hur många? hur mycket?'),
  ],
  [
    d('A', 'كم عمرك؟', 'kam ʿumruka?', 'How old are you?', 'Hur gammal är du?'),
    d('B', 'عمري ثلاثون سنة.', 'ʿumrī thalāthūna sana.', 'I’m thirty years old.', 'Jag är trettio år.'),
  ],
);

export const LEVEL2_LESSONS: Lesson[] = [
  lesson(
    'questions',
    6,
    { en: 'Questions', sv: 'Frågor', ar: 'أدوات الاستفهام' },
    { en: 'Ask what, who, where, why, how and when.', sv: 'Fråga vad, vem, var, varför, hur och när.', ar: 'أن تسأل: ماذا، من، أين، لماذا، كيف، ومتى.' },
    [
      w('q-what', 'ماذا', 'mādhā', 'what', 'vad'),
      w('q-who', 'من', 'man', 'who', 'vem'),
      w('q-where', 'أين', 'ayna', 'where', 'var'),
      w('q-why', 'لماذا', 'limādhā', 'why', 'varför'),
      w('q-how', 'كيف', 'kayfa', 'how', 'hur'),
      w('q-when', 'متى', 'matā', 'when', 'när'),
    ],
    [
      d('A', 'إلى أين أنت ذاهب؟', 'ilā ayna anta dhāhib?', 'Where are you going?', 'Vart ska du?'),
      d('B', 'إلى السوق. لماذا؟', 'ilā s-sūq. limādhā?', 'To the market. Why?', 'Till marknaden. Varför?'),
      d('A', 'متى ستعود؟', 'matā sataʿūd?', 'When are you coming back?', 'När kommer du tillbaka?'),
    ],
  ),
  lesson(
    'possession',
    6,
    { en: 'Mine and yours', sv: 'Min och din', ar: 'الملكية' },
    { en: 'Say whose something is.', sv: 'Säga vems något är.', ar: 'أن تقول لمن الشيء.' },
    [
      w('pos-mybook', 'كتابي', 'kitābī', 'my book', 'min bok'),
      w('pos-yourbook', 'كتابك', 'kitābuka / kitābuki', 'your book', 'din bok', GENDER_NOTE),
      w('pos-hisbook', 'كتابه', 'kitābuhu', 'his book', 'hans bok'),
      w('pos-herbook', 'كتابها', 'kitābuhā', 'her book', 'hennes bok'),
      w('pos-this-m', 'هذا', 'hādhā', 'this (masculine)', 'den här (maskulin)'),
      w('pos-this-f', 'هذه', 'hādhihi', 'this (feminine)', 'den här (feminin)'),
      w('pos-mybag', 'حقيبتي', 'ḥaqībatī', 'my bag', 'min väska'),
    ],
    [
      d('A', 'هل هذا كتابك؟', 'hal hādhā kitābuka?', 'Is this your book?', 'Är det här din bok?'),
      d('B', 'نعم، هذا كتابي. وهذه حقيبتي.', 'naʿam, hādhā kitābī. wa hādhihi ḥaqībatī.', 'Yes, it’s my book. And this is my bag.', 'Ja, det är min bok. Och det här är min väska.'),
    ],
  ),
  lesson(
    'market',
    7,
    { en: 'At the market', sv: 'På marknaden', ar: 'في السوق' },
    { en: 'Ask the price and buy something.', sv: 'Fråga om priset och köpa något.', ar: 'أن تسأل عن السعر وتشتري شيئاً.' },
    [
      w('mk-howmuch', 'بكم هذا؟', 'bikam hādhā?', 'How much is it?', 'Hur mycket kostar det?'),
      w('mk-expensive', 'غالٍ', 'ghālin', 'expensive', 'dyr'),
      w('mk-cheap', 'رخيص', 'rakhīṣ', 'cheap', 'billig'),
      w('mk-kilo', 'كيلو', 'kīlū', 'a kilo', 'ett kilo'),
      w('mk-lira', 'ليرة', 'līra', 'lira (pound)', 'lira (pund)'),
      w('mk-give', 'أعطني', 'aʿṭinī', 'give me', 'ge mig'),
      w('mk-enough', 'يكفي', 'yakfī', 'that’s enough', 'det räcker'),
    ],
    [
      d('A', 'بكم كيلو الطماطم؟', 'bikam kīlū ṭ-ṭamāṭim?', 'How much is a kilo of tomatoes?', 'Hur mycket kostar ett kilo tomater?'),
      d('B', 'بخمسين ليرة.', 'bi-khamsīna līra.', 'Fifty lira.', 'Femtio lira.'),
      d('A', 'غالٍ! أعطني نصف كيلو.', 'ghālin! aʿṭinī niṣfa kīlū.', 'Expensive! Give me half a kilo.', 'Dyrt! Ge mig ett halvt kilo.'),
    ],
  ),
  lesson(
    'restaurant',
    7,
    { en: 'At the restaurant', sv: 'På restaurangen', ar: 'في المطعم' },
    { en: 'Order food and ask for the bill.', sv: 'Beställa mat och be om notan.', ar: 'أن تطلب الطعام وتطلب الحساب.' },
    [
      w('rs-order', 'أريد أن أطلب', 'urīdu an aṭlub', 'I’d like to order', 'jag vill beställa'),
      w('rs-menu', 'قائمة الطعام', 'qāʾimat aṭ-ṭaʿām', 'the menu', 'menyn'),
      w('rs-bill', 'الحساب من فضلك', 'al-ḥisāb min faḍlik', 'the bill, please', 'notan, tack'),
      w('rs-tasty', 'لذيذ', 'ladhīdh', 'tasty', 'gott'),
      w('rs-enjoy', 'بالهناء والشفاء', 'bil-hanāʾi wa-sh-shifāʾ', 'enjoy your meal', 'smaklig måltid'),
      w('rs-full', 'شبعت', 'shabiʿtu', 'I’m full', 'jag är mätt'),
    ],
    [
      d('A', 'أهلاً! ماذا تحب أن تطلب؟', 'ahlan! mādhā tuḥibbu an taṭlub?', 'Hi! What would you like to order?', 'Hej! Vad vill du beställa?'),
      d('B', 'أريد فلافل وكوب شاي.', 'urīdu falāfil wa kūba shāy.', 'I’d like falafel and a glass of tea.', 'Jag vill ha falafel och ett glas te.'),
      d('A', 'بالهناء والشفاء!', 'bil-hanāʾi wa-sh-shifāʾ!', 'Enjoy your meal!', 'Smaklig måltid!'),
      d('B', 'لذيذ جداً. الحساب من فضلك.', 'ladhīdh jiddan. al-ḥisāb min faḍlik.', 'Very tasty. The bill, please.', 'Mycket gott. Notan, tack.'),
    ],
  ),
  lesson(
    'directions',
    6,
    { en: 'Directions', sv: 'Vägbeskrivning', ar: 'الاتجاهات' },
    { en: 'Ask the way and understand the answer.', sv: 'Fråga efter vägen och förstå svaret.', ar: 'أن تسأل عن الطريق وتفهم الجواب.' },
    [
      w('dr-station', 'أين المحطة؟', 'ayna l-maḥaṭṭa?', 'Where is the station?', 'Var är stationen?'),
      w('dr-right', 'يمين', 'yamīn', 'right', 'höger'),
      w('dr-left', 'يسار', 'yasār', 'left', 'vänster'),
      w('dr-straight', 'إلى الأمام', 'ilā l-amām', 'straight ahead', 'rakt fram'),
      w('dr-near', 'قريب', 'qarīb', 'near', 'nära'),
      w('dr-far', 'بعيد', 'baʿīd', 'far', 'långt bort'),
    ],
    [
      d('A', 'من فضلك، أين المحطة؟', 'min faḍlik, ayna l-maḥaṭṭa?', 'Excuse me, where is the station?', 'Ursäkta, var är stationen?'),
      d('B', 'امشِ إلى الأمام، ثم إلى اليمين. إنها قريبة.', 'imshi ilā l-amām, thumma ilā l-yamīn. innahā qarība.', 'Go straight, then right. It’s near.', 'Gå rakt fram och sedan höger. Det är nära.'),
    ],
  ),
  lesson(
    'verbs',
    7,
    { en: 'Everyday verbs', sv: 'Vardagliga verb', ar: 'أفعال يومية' },
    { en: 'Talk about now, the past and the future.', sv: 'Prata om nu, det förflutna och framtiden.', ar: 'أن تتحدّث عن الحاضر والماضي والمستقبل.' },
    [
      w('v-go', 'أذهب', 'adhhabu', 'I go', 'jag går'),
      w('v-went', 'ذهبت', 'dhahabtu', 'I went', 'jag gick'),
      w('v-willgo', 'سأذهب', 'sa-adhhabu', 'I will go', 'jag ska gå'),
      w('v-studying', 'أدرس', 'adrusu', 'I am studying', 'jag pluggar (just nu)'),
      w('v-eat', 'آكل', 'ākulu', 'I eat', 'jag äter'),
      w('v-drink', 'أشرب', 'ashrabu', 'I drink', 'jag dricker'),
      w('v-dontknow', 'لا أعرف', 'lā aʿrifu', 'I don’t know', 'jag vet inte'),
    ],
    [
      d('A', 'ماذا تفعل؟', 'mādhā tafʿal?', 'What are you doing?', 'Vad gör du?'),
      d('B', 'أدرس العربية. أمس ذهبت إلى المدرسة.', 'adrusu l-ʿarabiyya. ams dhahabtu ilā l-madrasa.', 'I’m studying Arabic. Yesterday I went to school.', 'Jag pluggar arabiska. Igår gick jag till skolan.'),
      d('A', 'وغداً؟', 'wa ghadan?', 'And tomorrow?', 'Och imorgon?'),
      d('B', 'غداً سأذهب إلى العمل.', 'ghadan sa-adhhabu ilā l-ʿamal.', 'Tomorrow I’ll go to work.', 'Imorgon ska jag gå till jobbet.'),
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
      ar: 'أن تُحيّي، وتعرّف بنفسك، وتسأل، وتطلب شيئاً.',
    },
    ['marhaba', 'ana-ismi', 'shukran', 'wt-want', 'q-where', 'mk-howmuch', 'rs-bill', 'dr-right', 't-tomorrow', 'p-we'].map(pick),
    [
      d('A', 'مرحباً! اسمي سارة. ما اسمك؟', 'marḥaban! ismī Sāra. mā smuka?', 'Hello! My name is Sara. What’s your name?', 'Hej! Jag heter Sara. Vad heter du?'),
      d('B', 'أهلاً! اسمي مارك. أين المطعم؟', 'ahlan! ismī Mark. ayna l-maṭʿam?', 'Hi! My name is Mark. Where is the restaurant?', 'Hej! Jag heter Mark. Var är restaurangen?'),
      d('A', 'إلى الأمام، ثم إلى اليسار.', 'ilā l-amām, thumma ilā l-yasār.', 'Straight on, then left.', 'Rakt fram och sedan vänster.'),
      d('B', 'شكراً! أريد قهوة، بكم هي؟', 'shukran! urīdu qahwa, bikam hiya?', 'Thanks! I want a coffee, how much is it?', 'Tack! Jag vill ha en kaffe, vad kostar den?'),
    ],
  );
}
