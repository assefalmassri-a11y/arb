import { w, d, lesson } from './lesson-helpers';
import type { Lesson } from './lessons';

/**
 * Real-life dialogues, after the core path: short everyday scenes in
 * Modern Standard Arabic (Fusha).
 * Draft content: needs review by an Arabic teacher.
 */
export const LIFE_LESSONS: Lesson[] = [
  lesson(
    'taxi',
    7,
    { en: 'In a taxi', sv: 'I en taxi', ar: 'في سيارة الأجرة' },
    { en: 'Tell the driver where to go and pay.', sv: 'Säga vart du ska och betala.', ar: 'أن تخبر السائق بوجهتك وتدفع.' },
    [
      w('tx-free', 'هل أنت متاح؟', 'hal anta mutāḥ?', 'are you free?', 'är du ledig?'),
      w('tx-take-me', 'خذني إلى…', 'khudhnī ilā…', 'take me to…', 'kör mig till…'),
      w('tx-stop', 'توقّف هنا', 'tawaqqaf hunā', 'stop here', 'stanna här'),
      w('tx-slowly', 'على مهلك', 'ʿalā mahlik', 'slow down', 'kör lugnt'),
      w('tx-change', 'هل معك فكّة؟', 'hal maʿaka fakka?', 'do you have change?', 'har du växel?'),
      w('tx-pleasure', 'بكل سرور', 'bi-kulli surūr', 'with pleasure', 'gärna'),
    ],
    [
      d('A', 'مرحباً، هل أنت متاح؟', 'marḥaban, hal anta mutāḥ?', 'Hello, are you free?', 'Hej, är du ledig?'),
      d('B', 'نعم، تفضّل. إلى أين؟', 'naʿam, tafaḍḍal. ilā ayna?', 'Yes, get in. Where to?', 'Ja, varsågod. Vart?'),
      d('A', 'خذني إلى المدينة القديمة من فضلك.', 'khudhnī ilā l-madīna al-qadīma min faḍlik.', 'Take me to the old city, please.', 'Kör mig till gamla stan, tack.'),
      d('B', 'بكل سرور.', 'bi-kulli surūr.', 'With pleasure.', 'Gärna.'),
      d('A', 'توقّف هنا. كم الأجرة؟', 'tawaqqaf hunā. kam al-ujra?', 'Stop here. How much?', 'Stanna här. Hur mycket?'),
      d('B', 'عشرون ألفاً.', 'ʿishrūna alfan.', 'Twenty thousand.', 'Tjugo tusen.'),
    ],
  ),
  lesson(
    'neighbours',
    7,
    { en: 'Meeting the neighbours', sv: 'Träffa grannarna', ar: 'مع الجيران' },
    { en: 'Introduce yourself to a neighbour and offer help.', sv: 'Presentera dig för en granne och erbjuda hjälp.', ar: 'أن تعرّف بنفسك للجيران وتعرض المساعدة.' },
    [
      w('nb-neighbour', 'جار / جارة', 'jār / jāra', 'neighbour (m / f)', 'granne (m / k)'),
      w('nb-welcome', 'أهلاً وسهلاً', 'ahlan wa sahlan', 'welcome', 'välkommen'),
      w('nb-honoured', 'تشرّفنا', 'tasharrafnā', 'nice to meet you', 'trevligt att träffas'),
      w('nb-need', 'إذا احتجت شيئاً…', 'idhā iḥtajta shayʾan…', 'if you need anything…', 'om du behöver något…'),
      w('nb-door', 'بابنا مفتوح', 'bābunā maftūḥ', 'our door is open', 'vår dörr står öppen'),
      w('nb-thanks', 'شكراً جزيلاً', 'shukran jazīlan', 'thank you very much', 'tack så mycket'),
    ],
    [
      d('A', 'مساء الخير! أنا جاركم الجديد.', 'masāʾa l-khayr! ana jārukum al-jadīd.', 'Good evening! I’m your new neighbour.', 'God kväll! Jag är er nya granne.'),
      d('B', 'أهلاً وسهلاً! تشرّفنا. من أين أنت؟', 'ahlan wa sahlan! tasharrafnā. min ayna anta?', 'Welcome! Nice to meet you. Where are you from?', 'Välkommen! Trevligt att träffas. Var kommer du ifrån?'),
      d('A', 'من السويد، لكنني أحب هذه المدينة كثيراً.', 'min as-suwayd, lākinnanī uḥibbu hādhihi l-madīna kathīran.', 'From Sweden, but I really love this city.', 'Från Sverige, men jag älskar verkligen den här staden.'),
      d('B', 'إذا احتجت شيئاً، بابنا مفتوح.', 'idhā iḥtajta shayʾan, bābunā maftūḥ.', 'If you need anything, our door is open.', 'Om du behöver något står vår dörr öppen.'),
      d('A', 'شكراً جزيلاً!', 'shukran jazīlan!', 'Thank you very much!', 'Tack så mycket!'),
    ],
  ),
  lesson(
    'pharmacy',
    7,
    { en: 'At the pharmacy', sv: 'På apoteket', ar: 'في الصيدلية' },
    { en: 'Say what hurts and understand the dose.', sv: 'Säga var det gör ont och förstå doseringen.', ar: 'أن تقول ما يؤلمك وتفهم طريقة أخذ الدواء.' },
    [
      w('ph-pharmacy', 'صيدلية', 'ṣaydaliyya', 'pharmacy', 'apotek'),
      w('ph-sick', 'مريض / مريضة', 'marīḍ / marīḍa', 'sick (m / f)', 'sjuk (m / k)'),
      w('ph-hurts', 'رأسي يؤلمني', 'raʾsī yuʾlimunī', 'my head hurts', 'jag har ont i huvudet'),
      w('ph-fever', 'حمّى', 'ḥummā', 'fever', 'feber'),
      w('ph-pill', 'حبّة', 'ḥabba', 'a pill', 'en tablett'),
      w('ph-get-well', 'سلامتك', 'salāmatuka', 'get well soon', 'krya på dig'),
    ],
    [
      d('A', 'أهلاً، ممّ تشكو؟', 'ahlan, mimma tashkū?', 'Hi, what’s wrong?', 'Hej, vad är det?'),
      d('B', 'رأسي يؤلمني، وعندي حمّى.', 'raʾsī yuʾlimunī, wa ʿindī ḥummā.', 'My head hurts and I have a fever.', 'Jag har ont i huvudet och feber.'),
      d('A', 'خذ هذا الدواء، حبّة كل ثماني ساعات.', 'khudh hādhā d-dawāʾ, ḥabbatan kulla thamānī sāʿāt.', 'Take this medicine, one pill every eight hours.', 'Ta den här medicinen, en tablett var åttonde timme.'),
      d('B', 'شكراً جزيلاً.', 'shukran jazīlan.', 'Thanks a lot.', 'Tack så mycket.'),
      d('A', 'سلامتك!', 'salāmatuka!', 'Get well soon!', 'Krya på dig!'),
    ],
  ),
  lesson(
    'phone',
    6,
    { en: 'On the phone', sv: 'I telefon', ar: 'على الهاتف' },
    { en: 'Answer a call and end it politely.', sv: 'Svara i telefon och avsluta artigt.', ar: 'أن تردّ على مكالمة وتُنهيها بأدب.' },
    [
      w('tel-hello', 'ألو', 'alū', 'hello (on the phone)', 'hallå (i telefon)'),
      w('tel-who', 'من المتكلّم؟', 'man al-mutakallim?', 'who’s speaking?', 'vem är det?'),
      w('tel-moment', 'لحظة من فضلك', 'laḥẓa min faḍlik', 'one moment', 'ett ögonblick'),
      w('tel-cant-hear', 'لا أسمعك', 'lā asmaʿuka', 'I can’t hear you', 'jag hör dig inte'),
      w('tel-call-later', 'سأتصل بك لاحقاً', 'sa-attaṣilu bika lāḥiqan', 'I’ll call you later', 'jag ringer dig senare'),
      w('tel-bye', 'إلى اللقاء', 'ilā l-liqāʾ', 'goodbye', 'adjö'),
    ],
    [
      d('A', 'ألو، مرحباً!', 'alū, marḥaban!', 'Hello!', 'Hallå, hej!'),
      d('B', 'أهلاً! من المتكلّم؟', 'ahlan! man al-mutakallim?', 'Hi! Who’s speaking?', 'Hej! Vem är det?'),
      d('A', 'أنا سارة. أين أنت؟', 'ana Sāra. ayna anta?', 'It’s Sara. Where are you?', 'Det är Sara. Var är du?'),
      d('B', 'لا أسمعك جيداً… سأتصل بكِ لاحقاً.', 'lā asmaʿuki jayyidan… sa-attaṣilu biki lāḥiqan.', 'I can’t hear you well… I’ll call you later.', 'Jag hör dig inte så bra… jag ringer dig senare.'),
      d('A', 'حسناً، إلى اللقاء!', 'ḥasanan, ilā l-liqāʾ!', 'OK, goodbye!', 'Okej, adjö!'),
    ],
  ),
  lesson(
    'visit',
    7,
    { en: 'Visiting friends', sv: 'På besök', ar: 'في زيارة' },
    { en: 'Be a good guest: greetings, coffee and saying goodbye.', sv: 'Vara en bra gäst: hälsningar, kaffe och att säga hej då.', ar: 'أن تكون ضيفاً لبقاً: التحية والقهوة والوداع.' },
    [
      w('vs-come-in', 'تفضّل', 'tafaḍḍal', 'come in / please', 'kom in / varsågod'),
      w('vs-welcome', 'أهلاً بك', 'ahlan bika', 'welcome to you', 'välkommen'),
      w('vs-coffee', 'هل تشرب قهوة؟', 'hal tashrabu qahwa?', 'would you like coffee?', 'vill du ha kaffe?'),
      w('vs-no-sugar', 'بدون سكّر', 'bidūni sukkar', 'without sugar', 'utan socker'),
      w('vs-must-go', 'يجب أن أذهب', 'yajibu an adhhab', 'I have to go', 'jag måste gå'),
      w('vs-early', 'ما زال الوقت مبكّراً', 'mā zāla l-waqtu mubakkiran', 'it’s still early', 'det är fortfarande tidigt'),
    ],
    [
      d('A', 'تفضّل، أهلاً بك!', 'tafaḍḍal, ahlan bika!', 'Come in, welcome!', 'Kom in, välkommen!'),
      d('B', 'أهلاً بكم، شكراً على الدعوة.', 'ahlan bikum, shukran ʿalā d-daʿwa.', 'Hello, thank you for the invitation.', 'Hej, tack för inbjudan.'),
      d('A', 'هل تشرب قهوة أم شاياً؟', 'hal tashrabu qahwa am shāyan?', 'Would you like coffee or tea?', 'Vill du ha kaffe eller te?'),
      d('B', 'قهوة، لكن بدون سكّر.', 'qahwa, lākin bidūni sukkar.', 'Coffee, but without sugar.', 'Kaffe, men utan socker.'),
      d('B', 'حسناً، يجب أن أذهب.', 'ḥasanan, yajibu an adhhab.', 'Well, I have to go.', 'Nåväl, jag måste gå.'),
      d('A', 'ما زال الوقت مبكّراً! ابقَ قليلاً.', 'mā zāla l-waqtu mubakkiran! ibqa qalīlan.', 'It’s still early! Stay a bit.', 'Det är fortfarande tidigt! Stanna lite.'),
    ],
  ),
];
