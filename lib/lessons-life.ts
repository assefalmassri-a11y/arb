import { w, d, lesson } from './lesson-helpers';
import type { Lesson } from './lessons';

/**
 * Real-life dialogues, after the core path: short scenes from daily life in Damascus.
 * Draft content: needs review by a native Syrian teacher.
 */
export const LIFE_LESSONS: Lesson[] = [
  lesson(
    'taxi',
    7,
    { en: 'In a taxi', sv: 'I en taxi', ar: 'بالتكسي' },
    { en: 'Tell the driver where to go and pay.', sv: 'Säga vart du ska och betala.', ar: 'تقول للشوفير لوين وتدفع.' },
    [
      w('tx-free', 'فاضي؟', 'fāḍi?', 'are you free?', 'är du ledig?'),
      w('tx-take-me', 'وصّلني على…', 'waṣṣelni ʿala…', 'take me to…', 'kör mig till…'),
      w('tx-stop', 'وقّف هون', 'waʾʾef hōn', 'stop here', 'stanna här'),
      w('tx-slowly', 'على مهلك', 'ʿala mahlak', 'slow down', 'kör lugnt'),
      w('tx-change', 'معك فراطة؟', 'maʿak frāṭa?', 'do you have change?', 'har du växel?'),
      w('tx-pleasure', 'تكرم عينك', 'tekram ʿēnak', 'with pleasure', 'gärna'),
    ],
    [
      d('A', 'مرحبا، فاضي؟', 'marḥaba, fāḍi?', 'Hello, are you free?', 'Hej, är du ledig?'),
      d('B', 'إيه، تفضّل. لوين؟', 'ē, tfaḍḍal. la-wēn?', 'Yes, get in. Where to?', 'Ja, varsågod. Vart?'),
      d('A', 'وصّلني على باب توما لو سمحت.', 'waṣṣelni ʿala Bāb Tūma law samaḥt.', 'Take me to Bab Touma, please.', 'Kör mig till Bab Touma, tack.'),
      d('B', 'تكرم عينك.', 'tekram ʿēnak.', 'With pleasure.', 'Gärna.'),
      d('A', 'وقّف هون. قدّيش؟', 'waʾʾef hōn. ʾaddēsh?', 'Stop here. How much?', 'Stanna här. Hur mycket?'),
      d('B', 'عشرين ألف.', 'ʿeshrīn alf.', 'Twenty thousand.', 'Tjugo tusen.'),
    ],
  ),
  lesson(
    'neighbours',
    7,
    { en: 'Meeting the neighbours', sv: 'Träffa grannarna', ar: 'مع الجيران' },
    { en: 'Introduce yourself to a neighbour and offer help.', sv: 'Presentera dig för en granne och erbjuda hjälp.', ar: 'تعرّف حالك عالجيران وتعرض المساعدة.' },
    [
      w('nb-neighbour', 'جار / جارة', 'jār / jāra', 'neighbour (m / f)', 'granne (m / k)'),
      w('nb-welcome', 'أهلا وسهلا', 'ahla w sahla', 'welcome', 'välkommen'),
      w('nb-honoured', 'تشرّفنا', 'tsharrafna', 'nice to meet you', 'trevligt att träffas'),
      w('nb-need', 'إذا بدك شي…', 'iza baddak shi…', 'if you need anything…', 'om du behöver något…'),
      w('nb-door', 'بابنا مفتوح', 'bābna maftūḥ', 'our door is open', 'vår dörr står öppen'),
      w('nb-thanks', 'يسلمو', 'yeslamo', 'thanks (warm)', 'tack (varmt)'),
    ],
    [
      d('A', 'مسا الخير! أنا جاركن الجديد.', 'masa l-khēr! ana jārkon ij-jdīd.', 'Good evening! I’m your new neighbour.', 'God kväll! Jag är er nya granne.'),
      d('B', 'أهلا وسهلا! تشرّفنا. من وين حضرتك؟', 'ahla w sahla! tsharrafna. men wēn ḥaḍertak?', 'Welcome! Nice to meet you. Where are you from?', 'Välkommen! Trevligt att träffas. Var kommer du ifrån?'),
      d('A', 'من السويد، بس بحب الشام كتير.', 'men is-Swēd, bass bḥebb ish-Shām ktīr.', 'From Sweden, but I really love Damascus.', 'Från Sverige, men jag älskar verkligen Damaskus.'),
      d('B', 'إذا بدك شي، بابنا مفتوح.', 'iza baddak shi, bābna maftūḥ.', 'If you need anything, our door is open.', 'Om du behöver något står vår dörr öppen.'),
      d('A', 'يسلمو! الله يخليك.', 'yeslamo! alla ykhallīk.', 'Thank you! Bless you.', 'Tack så mycket! Gud välsigne dig.'),
    ],
  ),
  lesson(
    'pharmacy',
    7,
    { en: 'At the pharmacy', sv: 'På apoteket', ar: 'بالصيدلية' },
    { en: 'Say what hurts and understand the dose.', sv: 'Säga var det gör ont och förstå doseringen.', ar: 'تقول شو بيوجعك وتفهم كيف تاخد الدوا.' },
    [
      w('ph-pharmacy', 'صيدلية', 'ṣaydaliyye', 'pharmacy', 'apotek'),
      w('ph-sick', 'مريض / مريضة', 'marīḍ / marīḍa', 'sick (m / f)', 'sjuk (m / k)'),
      w('ph-hurts', 'راسي بيوجعني', 'rāsi biwajjaʿni', 'my head hurts', 'jag har ont i huvudet'),
      w('ph-fever', 'سخونة', 'skhūne', 'fever', 'feber'),
      w('ph-pill', 'حبّة', 'ḥabbe', 'a pill', 'en tablett'),
      w('ph-get-well', 'سلامتك', 'salāmtak', 'get well soon', 'krya på dig'),
    ],
    [
      d('A', 'أهلين، شو بك؟', 'ahlēn, shū bak?', 'Hi, what’s wrong?', 'Hej, vad är det?'),
      d('B', 'راسي بيوجعني، وعندي سخونة.', 'rāsi biwajjaʿni, w ʿandi skhūne.', 'My head hurts and I have a fever.', 'Jag har ont i huvudet och feber.'),
      d('A', 'خود هالدوا، حبّة كل تمان ساعات.', 'khod had-dawa, ḥabbe kell tmān sāʿāt.', 'Take this medicine, one pill every eight hours.', 'Ta den här medicinen, en tablett var åttonde timme.'),
      d('B', 'شكراً كتير.', 'shukran ktīr.', 'Thanks a lot.', 'Tack så mycket.'),
      d('A', 'سلامتك!', 'salāmtak!', 'Get well soon!', 'Krya på dig!'),
    ],
  ),
  lesson(
    'phone',
    6,
    { en: 'On the phone', sv: 'I telefon', ar: 'عالتلفون' },
    { en: 'Answer a call and end it politely.', sv: 'Svara i telefon och avsluta artigt.', ar: 'ترد عالتلفون وتسكّر بأدب.' },
    [
      w('tel-hello', 'ألو', 'alo', 'hello (on the phone)', 'hallå (i telefon)'),
      w('tel-who', 'مين معي؟', 'mīn maʿi?', 'who’s speaking?', 'vem är det?'),
      w('tel-moment', 'لحظة', 'laḥẓa', 'one moment', 'ett ögonblick'),
      w('tel-cant-hear', 'ما عم اسمعك', 'ma ʿam esmaʿak', 'I can’t hear you', 'jag hör dig inte'),
      w('tel-call-later', 'بتصل فيك بعدين', 'bittaṣel fīk baʿdēn', 'I’ll call you later', 'jag ringer dig senare'),
      w('tel-bye', 'يلا باي', 'yalla bāy', 'OK, bye', 'okej, hej då'),
    ],
    [
      d('A', 'ألو، مرحبا!', 'alo, marḥaba!', 'Hello!', 'Hallå, hej!'),
      d('B', 'أهلين! مين معي؟', 'ahlēn! mīn maʿi?', 'Hi! Who’s speaking?', 'Hej! Vem är det?'),
      d('A', 'أنا سارة. وينك؟', 'ana Sāra. wēnak?', 'It’s Sara. Where are you?', 'Det är Sara. Var är du?'),
      d('B', 'ما عم اسمعك منيح… بتصل فيكي بعدين.', 'ma ʿam esmaʿik mnīḥ… bittaṣel fīki baʿdēn.', 'I can’t hear you well… I’ll call you later.', 'Jag hör dig inte så bra… jag ringer dig senare.'),
      d('A', 'ماشي، يلا باي!', 'māshi, yalla bāy!', 'OK, bye!', 'Okej, hej då!'),
    ],
  ),
  lesson(
    'visit',
    7,
    { en: 'Visiting friends', sv: 'På besök', ar: 'بزيارة' },
    { en: 'Be a good guest: greetings, coffee and saying goodbye.', sv: 'Vara en bra gäst: hälsningar, kaffe och att säga hej då.', ar: 'تكون ضيف شاطر: سلام، قهوة، ووداع.' },
    [
      w('vs-come-in', 'تفضّل', 'tfaḍḍal', 'come in / please', 'kom in / varsågod'),
      w('vs-welcome', 'نوّرت', 'nawwart', 'welcome (you brighten our home)', 'välkommen (du lyser upp vårt hem)'),
      w('vs-coffee', 'بتشرب قهوة؟', 'btishrab ʾahwe?', 'would you like coffee?', 'vill du ha kaffe?'),
      w('vs-no-sugar', 'سادة', 'sāde', 'without sugar', 'utan socker'),
      w('vs-must-go', 'لازم روح', 'lāzem rūḥ', 'I have to go', 'jag måste gå'),
      w('vs-early', 'لسّا بكّير', 'lessa bakkīr', 'it’s still early', 'det är fortfarande tidigt'),
    ],
    [
      d('A', 'تفضّل، نوّرت!', 'tfaḍḍal, nawwart!', 'Come in, welcome!', 'Kom in, välkommen!'),
      d('B', 'منوّرة بأهلها.', 'mnawwara b-ahla.', 'It’s you who brighten it (the usual reply).', 'Det är ni som lyser upp det (vanligt svar).'),
      d('A', 'بتشرب قهوة ولا شاي؟', 'btishrab ʾahwe walla shāy?', 'Would you like coffee or tea?', 'Vill du ha kaffe eller te?'),
      d('B', 'قهوة، بس سادة.', 'ʾahwe, bass sāde.', 'Coffee, but without sugar.', 'Kaffe, men utan socker.'),
      d('B', 'يلا، لازم روح.', 'yalla, lāzem rūḥ.', 'Well, I have to go.', 'Nåväl, jag måste gå.'),
      d('A', 'لسّا بكّير! خلّيك شوي.', 'lessa bakkīr! khallīk shway.', 'It’s still early! Stay a bit.', 'Det är fortfarande tidigt! Stanna lite.'),
    ],
  ),
];
