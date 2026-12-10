import type { Tri } from './lesson-helpers';
import type { Example } from './grammar';

/** One step of a topic's explanation: a title, a paragraph and optional examples. */
export type GuideStep = { title: Tri; text: Tri; examples: Example[] };

/**
 * Step-by-step explanations for the Practice area, keyed by grammar topic id
 * (plus 'verbs'). de/fr/ru/uk text lives in lib/translations/practice/*.json,
 * keyed by the English string. Generated content: keep every language in step.
 */
export const GUIDES: Record<string, GuideStep[]> = {
  "gender": [
    {
      title: { en: "Look at the end of the word", sv: "Titta på slutet av ordet", ar: "انظر إلى آخر الكلمة" },
      text: { en: "If a noun ends in ـَة (a round tāʾ, said -a), it is almost always feminine. Without it, a noun is usually masculine.", sv: "Om ett substantiv slutar på ـَة (ett runt tāʾ, uttalas -a) är det nästan alltid feminint. Utan det är substantivet oftast maskulint.", ar: "إذا انتهى الاسمُ بالتاءِ المربوطةِ ـَة فهو مؤنّثٌ في الغالب، وإن لم ينتهِ بها فهو مذكّرٌ في الغالب." },
      examples: [
        { ar: "مَدْرَسَةٌ", latin: "madrasa", en: "school (feminine)", sv: "skola (feminin)" },
        { ar: "بَابٌ", latin: "bāb", en: "door (masculine)", sv: "dörr (maskulin)" },
      ],
    },
    {
      title: { en: "Feminine without ـَة", sv: "Feminint utan ـَة", ar: "مؤنّثٌ بلا تاء" },
      text: { en: "A few words are feminine with no ending: words for women (أُمٌّ mother, بِنْتٌ girl), body parts that come in pairs (يَدٌ hand, عَيْنٌ eye), and most names of cities and countries.", sv: "Några ord är feminina utan ändelse: ord för kvinnor (أُمٌّ mor, بِنْتٌ flicka), kroppsdelar som finns i par (يَدٌ hand, عَيْنٌ öga) och de flesta namn på städer och länder.", ar: "بعضُ الكلماتِ مؤنّثةٌ بلا علامةٍ: ما يدلُّ على أنثى (أُمٌّ، بِنْتٌ)، وأعضاءُ الجسمِ المزدوجةُ (يَدٌ، عَيْنٌ)، وأكثرُ أسماءِ المدنِ والبلدانِ." },
      examples: [
        { ar: "أُمٌّ", latin: "umm", en: "mother (feminine)", sv: "mor (feminin)" },
        { ar: "يَدٌ", latin: "yad", en: "hand (feminine)", sv: "hand (feminin)" },
      ],
    },
    {
      title: { en: "Making the feminine", sv: "Bilda femininum", ar: "صياغة المؤنّث" },
      text: { en: "For people and adjectives, add ـَة to the masculine. The letter before it takes a fatḥa (a): طَالِبٌ → طَالِبَةٌ, كَبِيرٌ → كَبِيرَةٌ.", sv: "För personer och adjektiv lägger man till ـَة på den maskulina formen. Bokstaven före får en fatḥa (a): طَالِبٌ → طَالِبَةٌ, كَبِيرٌ → كَبِيرَةٌ.", ar: "في الأشخاصِ والصفاتِ نُضيفُ ـَة إلى المذكّرِ، ويُفتَحُ الحرفُ الذي قبلَها: طَالِبٌ ← طَالِبَةٌ، كَبِيرٌ ← كَبِيرَةٌ." },
      examples: [
        { ar: "كَبِيرٌ / كَبِيرَةٌ", latin: "kabīr / kabīra", en: "big (m / f)", sv: "stor (m / f)" },
      ],
    },
    {
      title: { en: "Adjectives come after and agree", sv: "Adjektivet kommer efter och böjs", ar: "الصفة بعد الموصوف وتطابقه" },
      text: { en: "The adjective comes after the noun and copies its gender. If the noun has اَلْ (the), the adjective takes اَلْ too.", sv: "Adjektivet kommer efter substantivet och tar samma genus. Har substantivet اَلْ (bestämd form) får adjektivet också اَلْ.", ar: "تأتي الصفةُ بعدَ الموصوفِ وتأخذُ جنسَه، وإذا كان الموصوفُ معرَّفاً بـ«ال» عُرِّفَت الصفةُ كذلك." },
      examples: [
        { ar: "سَيَّارَةٌ كَبِيرَةٌ", latin: "sayyāratun kabīra", en: "a big car", sv: "en stor bil" },
        { ar: "اَلْبَيْتُ الْكَبِيرُ", latin: "al-baytu l-kabīr", en: "the big house", sv: "det stora huset" },
      ],
    },
    {
      title: { en: "A sentence without “is”", sv: "En mening utan ”är”", ar: "جملةٌ بلا فعل" },
      text: { en: "Arabic has no word for “is” in the present. Put اَلْ on the noun but not on the adjective, and you have a sentence: اَلْبَيْتُ كَبِيرٌ = the house is big.", sv: "Arabiskan har inget ord för ”är” i presens. Sätt اَلْ på substantivet men inte på adjektivet, så blir det en mening: اَلْبَيْتُ كَبِيرٌ = huset är stort.", ar: "لا نحتاجُ في المضارعِ إلى فعلٍ بمعنى «يكون»: إذا عرّفنا الاسمَ ولم نعرّف الصفةَ صارت جملةً: اَلْبَيْتُ كَبِيرٌ." },
      examples: [
        { ar: "اَلْبَيْتُ كَبِيرٌ", latin: "al-baytu kabīr", en: "the house is big", sv: "huset är stort" },
        { ar: "اَلسَّيَّارَةُ جَمِيلَةٌ", latin: "as-sayyāratu jamīla", en: "the car is beautiful", sv: "bilen är vacker" },
      ],
    },
  ],
  "pronoun-endings": [
    {
      title: { en: "One ending for each person", sv: "En ändelse för varje person", ar: "لكلّ ضميرٍ لاحقة" },
      text: { en: "Arabic has no separate words for my, your, his. A short ending is joined to the noun: كِتَابٌ a book → كِتَابِي my book.", sv: "Arabiskan har inga egna ord för min, din, hans. En kort ändelse sätts ihop med substantivet: كِتَابٌ en bok → كِتَابِي min bok.", ar: "لا توجدُ في العربيّةِ كلماتٌ منفصلةٌ للملكيّةِ، بل نَصِلُ ضميراً قصيراً بآخرِ الاسمِ: كِتَابٌ ← كِتَابِي." },
      examples: [
        { ar: "كِتَابِي", latin: "kitābī", en: "my book", sv: "min bok" },
      ],
    },
    {
      title: { en: "The noun loses -un and al-", sv: "Substantivet tappar -un och al-", ar: "يُحذَف التنوين و«ال»" },
      text: { en: "The ending ـٌ (-un) disappears and you never add اَلْ: say كِتَابُهُ (his book), never اَلْكِتَابُهُ. The ending already makes the word definite.", sv: "Ändelsen ـٌ (-un) försvinner och man lägger aldrig till اَلْ: säg كِتَابُهُ (hans bok), aldrig اَلْكِتَابُهُ. Ändelsen gör redan ordet bestämt.", ar: "يُحذَفُ التنوينُ ولا نُدخِلُ «ال»: نقولُ كِتَابُهُ ولا نقولُ اَلْكِتَابُهُ، فالضميرُ يجعلُ الاسمَ معرفةً." },
      examples: [
        { ar: "كِتَابُهُ", latin: "kitābuhu", en: "his book", sv: "hans bok" },
      ],
    },
    {
      title: { en: "“Your”: to a man, a woman, several", sv: "”Din”: till en man, en kvinna, flera", ar: "المخاطَب والمخاطَبة والجمع" },
      text: { en: "“Your” has three forms: ـُكَ (-uka) to a man, ـُكِ (-uki) to a woman, ـُكُمْ (-ukum) to several people. Listen for the last vowel.", sv: "”Din” har tre former: ـُكَ (-uka) till en man, ـُكِ (-uki) till en kvinna, ـُكُمْ (-ukum) till flera. Lyssna på sista vokalen.", ar: "لضميرِ المخاطَبِ ثلاثُ صيغٍ: ـُكَ للمذكّرِ، وـُكِ للمؤنّثِ، وـُكُمْ للجمعِ. انتبهْ إلى الحركةِ الأخيرةِ." },
      examples: [
        { ar: "كِتَابُكُمْ", latin: "kitābukum", en: "your book (to several people)", sv: "er bok" },
      ],
    },
    {
      title: { en: "ـَة becomes ـَت", sv: "ـَة blir ـَت", ar: "التاء المربوطة تُفتَح" },
      text: { en: "The round ة turns into an ordinary ت that you pronounce: سَيَّارَةٌ sayyāra → سَيَّارَتُهَا sayyāratuhā, her car.", sv: "Det runda ة blir ett vanligt ت som uttalas: سَيَّارَةٌ sayyāra → سَيَّارَتُهَا sayyāratuhā, hennes bil.", ar: "تصيرُ التاءُ المربوطةُ تاءً مفتوحةً تُنطَقُ: سَيَّارَةٌ ← سَيَّارَتُهَا." },
      examples: [
        { ar: "سَيَّارَتُهَا", latin: "sayyāratuhā", en: "her car", sv: "hennes bil" },
      ],
    },
    {
      title: { en: "The same endings on small words", sv: "Samma ändelser på små ord", ar: "الضمائر نفسها مع الحروف" },
      text: { en: "The endings also go on little words: مَعِي with me, لَكَ for you. عِنْدِي (literally “at me”) is how Arabic says “I have”.", sv: "Ändelserna sätts också på små ord: مَعِي med mig, لَكَ till dig. عِنْدِي (ordagrant ”hos mig”) är hur man säger ”jag har”.", ar: "تتّصلُ الضمائرُ نفسُها بالحروفِ والظروفِ: مَعِي، لَكَ. ونقولُ عِنْدِي للتعبيرِ عن الملكيّةِ." },
      examples: [
        { ar: "عِنْدِي سَيَّارَةٌ", latin: "ʿindī sayyāra", en: "I have a car", sv: "jag har en bil" },
      ],
    },
  ],
  "sun-moon": [
    {
      title: { en: "Writing “the”", sv: "Att skriva bestämd form", ar: "كتابة «ال»" },
      text: { en: "“The” is اَلْ, written joined to the front of the word. It is the same for every word: masculine or feminine, singular or plural.", sv: "Bestämd form är اَلْ, som skrivs ihop med ordets början. Den är likadan för alla ord: maskulina, feminina, singular och plural.", ar: "أداةُ التعريفِ «ال» تُكتَبُ متّصلةً بأوّلِ الكلمةِ، وهي واحدةٌ للمذكّرِ والمؤنّثِ والمفردِ والجمعِ." },
      examples: [
        { ar: "بَيْتٌ / اَلْبَيْتُ", latin: "bayt / al-bayt", en: "a house / the house", sv: "ett hus / huset" },
      ],
    },
    {
      title: { en: "Moon letters: say the l", sv: "Månbokstäver: säg l", ar: "الحروف القمرية: انطق اللام" },
      text: { en: "If the word starts with a moon letter, such as ب ق ك م, say al- clearly. The ل carries a sukūn: اَلْقَمَرُ al-qamar.", sv: "Om ordet börjar med en månbokstav, som ب ق ك م, säger man al- tydligt. ل har en sukūn: اَلْقَمَرُ al-qamar.", ar: "إذا بدأت الكلمةُ بحرفٍ قمريٍّ مثلِ ب ق ك م نطقنا اللامَ ساكنةً: اَلْقَمَرُ." },
      examples: [
        { ar: "اَلْقَمَرُ", latin: "al-qamar", en: "the moon", sv: "månen" },
      ],
    },
    {
      title: { en: "Sun letters: double the next letter", sv: "Solbokstäver: dubbla nästa bokstav", ar: "الحروف الشمسية: شدّد الحرف" },
      text: { en: "If the word starts with a sun letter, such as ت د س ش ن ر, the ل is written but not said. Instead the first letter is doubled, shown by a shadda: اَلشَّمْسُ ash-shams, not al-shams.", sv: "Om ordet börjar med en solbokstav, som ت د س ش ن ر, skrivs ل men uttalas inte. I stället dubbleras första bokstaven, vilket visas med shadda: اَلشَّمْسُ ash-shams, inte al-shams.", ar: "إذا بدأت الكلمةُ بحرفٍ شمسيٍّ مثلِ ت د س ش ن ر كُتِبَت اللامُ ولم تُنطَق، وشُدِّدَ الحرفُ الأوّلُ: اَلشَّمْسُ." },
      examples: [
        { ar: "اَلشَّمْسُ", latin: "ash-shams", en: "the sun", sv: "solen" },
        { ar: "اَلنُّورُ", latin: "an-nūr", en: "the light", sv: "ljuset" },
      ],
    },
    {
      title: { en: "A trick to remember", sv: "Ett knep att komma ihåg", ar: "طريقة للتذكّر" },
      text: { en: "Sun letters are said with the tip of the tongue near the teeth, where l is said too, so the l melts into them. Say the first sound slowly: if your tongue is already where l would be, it is a sun letter.", sv: "Solbokstäver uttalas med tungspetsen nära tänderna, där l också uttalas, så l smälter in i dem. Säg första ljudet långsamt: är tungan redan där l skulle vara är det en solbokstav.", ar: "الحروفُ الشمسيّةُ تخرجُ من طرفِ اللسانِ قربَ الأسنانِ، وهو مخرجُ اللامِ نفسُه، ولذلك تُدغَمُ فيها اللامُ." },
      examples: [
      ],
    },
    {
      title: { en: "After a vowel, al- loses its a", sv: "Efter en vokal försvinner a i al-", ar: "همزة الوصل تسقط في الدَّرْج" },
      text: { en: "When a word ending in a vowel comes before, the a of al- is not said: فِي الْبَيْتِ fi l-bayt, in the house; إِلَى السُّوقِ ila s-sūq, to the market.", sv: "När ordet före slutar på vokal uttalas inte a i al-: فِي الْبَيْتِ fi l-bayt, i huset; إِلَى السُّوقِ ila s-sūq, till marknaden.", ar: "إذا سبقتها كلمةٌ تنتهي بحركةٍ سقطت همزةُ «ال» في النطقِ: فِي الْبَيْتِ، إِلَى السُّوقِ." },
      examples: [
        { ar: "فِي الْبَيْتِ", latin: "fi l-bayt", en: "in the house", sv: "i huset" },
        { ar: "إِلَى السُّوقِ", latin: "ila s-sūq", en: "to the market", sv: "till marknaden" },
      ],
    },
  ],
  "dual-plural": [
    {
      title: { en: "One, two, many", sv: "En, två, många", ar: "مفرد ومثنّى وجمع" },
      text: { en: "Arabic nouns have three numbers: singular (one), dual (exactly two) and plural (three or more). The dual alone already means “two”, so you don't need the word اِثْنَانِ.", sv: "Arabiska substantiv har tre numerus: singular (en), dualis (exakt två) och plural (tre eller fler). Dualis betyder redan ”två”, så ordet اِثْنَانِ behövs inte.", ar: "للاسمِ ثلاثُ صيغٍ: المفردُ للواحدِ، والمثنّى للاثنينِ، والجمعُ لثلاثةٍ فأكثرَ. والمثنّى يدلُّ وحدَه على العددِ فلا نقولُ «اثنانِ»." },
      examples: [
        { ar: "كِتَابٌ / كِتَابَانِ / كُتُبٌ", latin: "kitāb / kitābān / kutub", en: "a book / two books / books", sv: "en bok / två böcker / böcker" },
      ],
    },
    {
      title: { en: "Making the dual", sv: "Bilda dualis", ar: "صياغة المثنّى" },
      text: { en: "Add ـَانِ (-āni) to the singular; a word in ـَة keeps a ت. After words like فِي (in) or مَعَ (with) the ending becomes ـَيْنِ (-ayni).", sv: "Lägg till ـَانِ (-āni) på singularformen; ett ord på ـَة behåller ett ت. Efter ord som فِي (i) eller مَعَ (med) blir ändelsen ـَيْنِ (-ayni).", ar: "نُضيفُ ـَانِ إلى المفردِ وتُفتَحُ التاءُ المربوطةُ، وبعدَ حروفِ الجرِّ مثلِ فِي ومَعَ تصيرُ اللاحقةُ ـَيْنِ." },
      examples: [
        { ar: "بَيْتَانِ", latin: "baytān", en: "two houses", sv: "två hus" },
        { ar: "فِي بَيْتَيْنِ", latin: "fī baytayn", en: "in two houses", sv: "i två hus" },
      ],
    },
    {
      title: { en: "Plural for men", sv: "Plural för män", ar: "جمع المذكّر السالم" },
      text: { en: "For groups of men, and for many job words, add ـُونَ (-ūna): مُهَنْدِسٌ → مُهَنْدِسُونَ. After words like فِي or مَعَ it becomes ـِينَ (-īna).", sv: "För grupper av män, och för många yrkesord, lägg till ـُونَ (-ūna): مُهَنْدِسٌ → مُهَنْدِسُونَ. Efter ord som فِي eller مَعَ blir det ـِينَ (-īna).", ar: "نجمعُ المذكّرَ العاقلَ وكثيراً من أسماءِ المهنِ بإضافةِ ـُونَ: مُهَنْدِسٌ ← مُهَنْدِسُونَ، وتصيرُ ـِينَ بعدَ حروفِ الجرِّ." },
      examples: [
        { ar: "مُهَنْدِسُونَ", latin: "muhandisūn", en: "engineers (men)", sv: "ingenjörer (män)" },
      ],
    },
    {
      title: { en: "Plural for women and many things", sv: "Plural för kvinnor och många saker", ar: "جمع المؤنّث السالم" },
      text: { en: "Change ـَة to ـَاتٌ (-āt): مُعَلِّمَةٌ → مُعَلِّمَاتٌ. Many feminine things use it too: سَيَّارَةٌ → سَيَّارَاتٌ.", sv: "Byt ـَة mot ـَاتٌ (-āt): مُعَلِّمَةٌ → مُعَلِّمَاتٌ. Många feminina saker får den också: سَيَّارَةٌ → سَيَّارَاتٌ.", ar: "نُبدِلُ التاءَ المربوطةَ بـ ـَاتٌ: مُعَلِّمَةٌ ← مُعَلِّمَاتٌ، وكذلك كثيرٌ من الأشياءِ المؤنّثةِ: سَيَّارَةٌ ← سَيَّارَاتٌ." },
      examples: [
        { ar: "سَيَّارَاتٌ", latin: "sayyārāt", en: "cars", sv: "bilar" },
      ],
    },
    {
      title: { en: "Broken plurals", sv: "Brutna plural", ar: "جمع التكسير" },
      text: { en: "Most other nouns change their vowels inside the word: كِتَابٌ → كُتُبٌ, وَلَدٌ → أَوْلَادٌ, بَيْتٌ → بُيُوتٌ. There are patterns, but at first learn each plural together with its word.", sv: "De flesta andra substantiv byter vokaler inuti ordet: كِتَابٌ → كُتُبٌ, وَلَدٌ → أَوْلَادٌ, بَيْتٌ → بُيُوتٌ. Det finns mönster, men lär dig först varje plural tillsammans med ordet.", ar: "أكثرُ الأسماءِ الأخرى تتغيّرُ حركاتُها في الداخلِ: كِتَابٌ ← كُتُبٌ، وَلَدٌ ← أَوْلَادٌ، بَيْتٌ ← بُيُوتٌ. لها أوزانٌ، لكنِ احفظْ جمعَ كلِّ كلمةٍ معها في البدايةِ." },
      examples: [
        { ar: "بُيُوتٌ", latin: "buyūt", en: "houses", sv: "hus (plural)" },
      ],
    },
    {
      title: { en: "Plural things count as “she”", sv: "Plural av saker räknas som ”hon”", ar: "جمع غير العاقل يُعامَل كالمؤنّث" },
      text: { en: "Plurals of things and animals (not people) take a feminine singular adjective: كُتُبٌ جَدِيدَةٌ new books, سَيَّارَاتٌ كَبِيرَةٌ big cars.", sv: "Plural av saker och djur (inte personer) får ett feminint adjektiv i singular: كُتُبٌ جَدِيدَةٌ nya böcker, سَيَّارَاتٌ كَبِيرَةٌ stora bilar.", ar: "جمعُ غيرِ العاقلِ يُوصَفُ بالمفردِ المؤنّثِ: كُتُبٌ جَدِيدَةٌ، سَيَّارَاتٌ كَبِيرَةٌ." },
      examples: [
        { ar: "كُتُبٌ جَدِيدَةٌ", latin: "kutubun jadīda", en: "new books", sv: "nya böcker" },
      ],
    },
  ],
  "numbers": [
    {
      title: { en: "Start with 1–10", sv: "Börja med 1–10", ar: "ابدأ بالأعداد ١–١٠" },
      text: { en: "Learn these ten first; every other number up to 100 is built from them: وَاحِدٌ، اثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ، سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ، عَشَرَةٌ.", sv: "Lär dig de här tio först; alla andra tal upp till 100 byggs av dem: وَاحِدٌ، اثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ، سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ، عَشَرَةٌ.", ar: "احفظِ الأعدادَ العشرةَ أوّلاً، فمنها تُبنى الأعدادُ كلُّها حتى المئةِ: وَاحِدٌ، اثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ، سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ، عَشَرَةٌ." },
      examples: [
        { ar: "خَمْسَةٌ", latin: "khamsa", en: "five (5)", sv: "fem (5)" },
      ],
    },
    {
      title: { en: "11–19: “three-ten”", sv: "11–19: ”tre-tio”", ar: "من ١١ إلى ١٩" },
      text: { en: "Say the unit, then عَشَرَ (ten), as two words: ثَلَاثَةَ عَشَرَ 13 is literally “three ten”. Both words end in -a. 11 and 12 are special: أَحَدَ عَشَرَ, اثْنَا عَشَرَ.", sv: "Säg entalet och sedan عَشَرَ (tio), som två ord: ثَلَاثَةَ عَشَرَ 13 är ordagrant ”tre tio”. Båda orden slutar på -a. 11 och 12 är speciella: أَحَدَ عَشَرَ, اثْنَا عَشَرَ.", ar: "نقولُ الآحادَ ثمّ عَشَرَ في كلمتينِ مفتوحتينِ: ثَلَاثَةَ عَشَرَ. ولـ١١ و١٢ صيغتانِ خاصّتانِ: أَحَدَ عَشَرَ، اثْنَا عَشَرَ." },
      examples: [
        { ar: "سَبْعَةَ عَشَرَ", latin: "sabʿata ʿashar", en: "seventeen (17)", sv: "sjutton (17)" },
      ],
    },
    {
      title: { en: "The tens: add -ūn", sv: "Tiotalen: lägg till -ūn", ar: "العقود: أضِف ـُونَ" },
      text: { en: "Take a unit and add ـُونَ: ثَلَاثَة → ثَلَاثُونَ 30, خَمْسَة → خَمْسُونَ 50, سِتَّة → سِتُّونَ 60. Only 20 is different: عِشْرُونَ.", sv: "Ta ett ental och lägg till ـُونَ: ثَلَاثَة → ثَلَاثُونَ 30, خَمْسَة → خَمْسُونَ 50, سِتَّة → سِتُّونَ 60. Bara 20 är annorlunda: عِشْرُونَ.", ar: "نأخذُ العددَ ونُضيفُ ـُونَ: ثَلَاثُونَ، خَمْسُونَ، سِتُّونَ. والعشرون وحدَها مختلفةٌ: عِشْرُونَ." },
      examples: [
        { ar: "سِتُّونَ", latin: "sittūn", en: "sixty (60)", sv: "sextio (60)" },
      ],
    },
    {
      title: { en: "21–99: unit first", sv: "21–99: entalet först", ar: "من ٢١ إلى ٩٩: الآحاد أوّلاً" },
      text: { en: "Say the unit, then وَ (and), then the ten: 47 = سَبْعَةٌ وَأَرْبَعُونَ, “seven and forty”, just like German siebenundvierzig.", sv: "Säg entalet, sedan وَ (och), sedan tiotalet: 47 = سَبْعَةٌ وَأَرْبَعُونَ, ”sju och fyrtio”, precis som tyskans siebenundvierzig.", ar: "نقولُ الآحادَ ثمّ واوَ العطفِ ثمّ العقدَ: ٤٧ = سَبْعَةٌ وَأَرْبَعُونَ." },
      examples: [
        { ar: "سَبْعَةٌ وَأَرْبَعُونَ", latin: "sabʿa wa-arbaʿūn", en: "forty-seven (47)", sv: "fyrtiosju (47)" },
      ],
    },
    {
      title: { en: "Reading the digits", sv: "Läsa siffrorna", ar: "قراءة الأرقام" },
      text: { en: "Arabic digits are ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. Arabic text runs right to left, but numbers are written left to right: ٤٧ is 47 and ١٠٠ is 100.", sv: "Arabiska siffror är ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. Arabisk text går från höger till vänster, men tal skrivs från vänster till höger: ٤٧ är 47 och ١٠٠ är 100.", ar: "الأرقامُ هي ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. نكتبُ النصَّ من اليمينِ، أمّا الأعدادُ فمن اليسارِ: ٤٧ و١٠٠." },
      examples: [
      ],
    },
    {
      title: { en: "Counting things", sv: "Räkna saker", ar: "العدد مع المعدود" },
      text: { en: "With 3–10 the noun is plural: ثَلَاثَةُ كُتُبٍ three books. From 11 on it is singular: عِشْرُونَ كِتَابًا twenty books. The full rules come later; for now learn such phrases as they are.", sv: "Med 3–10 står substantivet i plural: ثَلَاثَةُ كُتُبٍ tre böcker. Från 11 står det i singular: عِشْرُونَ كِتَابًا tjugo böcker. De fullständiga reglerna kommer senare; lär dig sådana fraser som de är tills vidare.", ar: "من ٣ إلى ١٠ يكونُ المعدودُ جمعاً: ثَلَاثَةُ كُتُبٍ، ومن ١١ فصاعداً يكونُ مفرداً: عِشْرُونَ كِتَابًا. سنتعلّمُ القواعدَ كاملةً لاحقاً." },
      examples: [
        { ar: "ثَلَاثَةُ كُتُبٍ", latin: "thalāthatu kutub", en: "three books", sv: "tre böcker" },
        { ar: "عِشْرُونَ كِتَابًا", latin: "ʿishrūna kitāban", en: "twenty books", sv: "tjugo böcker" },
      ],
    },
  ],
  "time": [
    {
      title: { en: "Asking the time", sv: "Fråga vad klockan är", ar: "السؤال عن الوقت" },
      text: { en: "Ask كَمِ السَّاعَةُ؟, literally “how much is the hour?”. السَّاعَةُ means both “the clock” and “the hour”.", sv: "Fråga كَمِ السَّاعَةُ؟, ordagrant ”hur mycket är timmen?”. السَّاعَةُ betyder både ”klockan” och ”timmen”.", ar: "نسألُ: كَمِ السَّاعَةُ؟ وكلمةُ السَّاعَةِ تعني الآلةَ والوقتَ معاً." },
      examples: [
        { ar: "كَمِ السَّاعَةُ؟", latin: "kami s-sāʿa?", en: "What time is it?", sv: "Vad är klockan?" },
      ],
    },
    {
      title: { en: "The hour is “the third”, not “three”", sv: "Timmen är ”den tredje”, inte ”tre”", ar: "الساعة بالعدد الترتيبي" },
      text: { en: "Arabic says “the hour is the third”: السَّاعَةُ الثَّالِثَةُ = 3 o’clock. The forms are feminine because سَاعَة is feminine. Only 1 o’clock uses الْوَاحِدَةُ (“the one”).", sv: "Arabiskan säger ”timmen är den tredje”: السَّاعَةُ الثَّالِثَةُ = klockan tre. Formerna är feminina eftersom سَاعَة är feminint. Bara klockan ett använder الْوَاحِدَةُ (”den ena”).", ar: "نقولُ السَّاعَةُ ثمّ العددَ الترتيبيَّ المؤنّثَ لأنّ السّاعةَ مؤنّثةٌ: السَّاعَةُ الثَّالِثَةُ، إلّا الواحدةَ فنقولُ: السَّاعَةُ الْوَاحِدَةُ." },
      examples: [
        { ar: "السَّاعَةُ الْخَامِسَةُ", latin: "as-sāʿa al-khāmisa", en: "five o’clock", sv: "klockan fem" },
      ],
    },
    {
      title: { en: "Quarter past and half past", sv: "Kvart över och halv", ar: "الربع والنصف" },
      text: { en: "Add وَالرُّبْعُ (“and the quarter”) or وَالنِّصْفُ (“and the half”) after the hour: السَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ = 5:30.", sv: "Lägg till وَالرُّبْعُ (”och kvarten”) eller وَالنِّصْفُ (”och halvan”) efter timmen: السَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ = 5.30.", ar: "نُضيفُ بعدَ الساعةِ وَالرُّبْعُ أو وَالنِّصْفُ: السَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ." },
      examples: [
        { ar: "السَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ", latin: "as-sāʿa al-khāmisa wa-n-niṣf", en: "half past five (5:30)", sv: "halv sex (5.30)" },
      ],
    },
    {
      title: { en: "Quarter to", sv: "Kvart i", ar: "إلّا ربعاً" },
      text: { en: "Take the next hour and add إِلَّا رُبْعًا (“minus a quarter”): 4:45 = السَّاعَةُ الْخَامِسَةُ إِلَّا رُبْعًا.", sv: "Ta nästa timme och lägg till إِلَّا رُبْعًا (”minus en kvart”): 4.45 = السَّاعَةُ الْخَامِسَةُ إِلَّا رُبْعًا.", ar: "نذكرُ الساعةَ التاليةَ ونُضيفُ إِلَّا رُبْعًا: ٤:٤٥ = السَّاعَةُ الْخَامِسَةُ إِلَّا رُبْعًا." },
      examples: [
        { ar: "السَّاعَةُ الْخَامِسَةُ إِلَّا رُبْعًا", latin: "as-sāʿa al-khāmisa illā rubʿan", en: "quarter to five (4:45)", sv: "kvart i fem (4.45)" },
      ],
    },
    {
      title: { en: "Morning or evening", sv: "Morgon eller kväll", ar: "صباحاً أو مساءً" },
      text: { en: "Arabic usually counts to 12. Add صَبَاحًا (in the morning) or مَسَاءً (in the evening): السَّاعَةُ الثَّامِنَةُ صَبَاحًا = 8 a.m.", sv: "Arabiskan räknar oftast till 12. Lägg till صَبَاحًا (på morgonen) eller مَسَاءً (på kvällen): السَّاعَةُ الثَّامِنَةُ صَبَاحًا = klockan 8 på morgonen.", ar: "نعدُّ الساعاتِ عادةً حتى الثانيةَ عشرةَ ونُضيفُ صَبَاحًا أو مَسَاءً: السَّاعَةُ الثَّامِنَةُ صَبَاحًا." },
      examples: [
        { ar: "السَّاعَةُ الثَّامِنَةُ صَبَاحًا", latin: "as-sāʿa ath-thāmina ṣabāḥan", en: "eight in the morning", sv: "klockan åtta på morgonen" },
      ],
    },
  ],
  "days": [
    {
      title: { en: "Days always take al-", sv: "Dagar har alltid al-", ar: "أسماء الأيّام معرَّفة" },
      text: { en: "Day names always have اَلْ: اَلسَّبْتُ Saturday. You can also say “the day of …”: يَوْمُ السَّبْتِ.", sv: "Dagnamn har alltid اَلْ: اَلسَّبْتُ lördag. Man kan också säga ”dagen …”: يَوْمُ السَّبْتِ.", ar: "أسماءُ الأيّامِ معرَّفةٌ دائماً بـ«ال»: اَلسَّبْتُ، ويمكنُ أن نقولَ: يَوْمُ السَّبْتِ." },
      examples: [
        { ar: "يَوْمُ السَّبْتِ", latin: "yawmu s-sabt", en: "Saturday (“the day of Saturday”)", sv: "lördag (”lördagens dag”)" },
      ],
    },
    {
      title: { en: "Counted from Sunday", sv: "Räknade från söndag", ar: "مأخوذة من الأعداد" },
      text: { en: "Sunday to Thursday come from the numbers 1–5: أَحَد one, اِثْنَان two, ثَلَاثَة three, أَرْبَعَة four, خَمْسَة five. Friday, اَلْجُمُعَةُ, means “the gathering” (for Friday prayer); Saturday, اَلسَّبْتُ, is the sabbath.", sv: "Söndag till torsdag kommer från talen 1–5: أَحَد ett, اِثْنَان två, ثَلَاثَة tre, أَرْبَعَة fyra, خَمْسَة fem. Fredag, اَلْجُمُعَةُ, betyder ”samlingen” (för fredagsbönen); lördag, اَلسَّبْتُ, är sabbaten.", ar: "الأحدُ إلى الخميسِ من الأعدادِ ١–٥: أَحَد، اِثْنَان، ثَلَاثَة، أَرْبَعَة، خَمْسَة. والجُمُعةُ من الاجتماعِ لصلاةِ الجمعةِ، والسَّبتُ يومُ الراحةِ." },
      examples: [
        { ar: "اَلْخَمِيسُ", latin: "al-khamīs", en: "Thursday (from خَمْسَة, five)", sv: "torsdag (från خَمْسَة, fem)" },
      ],
    },
    {
      title: { en: "“On Monday”", sv: "”På måndag”", ar: "«يومَ الاثنين»" },
      text: { en: "To say when something happens, use يَوْمَ (with -a) before the day, or فِي يَوْمِ: أُسَافِرُ يَوْمَ الِاثْنَيْنِ I travel on Monday.", sv: "För att säga när något händer, använd يَوْمَ (med -a) före dagen, eller فِي يَوْمِ: أُسَافِرُ يَوْمَ الِاثْنَيْنِ jag reser på måndag.", ar: "للدلالةِ على الزمنِ نقولُ يَوْمَ (منصوباً) أو فِي يَوْمِ: أُسَافِرُ يَوْمَ الِاثْنَيْنِ." },
      examples: [
        { ar: "أُسَافِرُ يَوْمَ الِاثْنَيْنِ", latin: "usāfiru yawma l-ithnayn", en: "I travel on Monday", sv: "jag reser på måndag" },
      ],
    },
    {
      title: { en: "Today, tomorrow, yesterday", sv: "Idag, imorgon, igår", ar: "اليوم وغداً وأمس" },
      text: { en: "اَلْيَوْمَ today, غَدًا tomorrow, أَمْسِ yesterday. To ask the day: مَا الْيَوْمُ؟ What day is it?", sv: "اَلْيَوْمَ idag, غَدًا imorgon, أَمْسِ igår. Fråga om dagen: مَا الْيَوْمُ؟ Vilken dag är det?", ar: "اَلْيَوْمَ، غَدًا، أَمْسِ. ونسألُ عن اليومِ: مَا الْيَوْمُ؟" },
      examples: [
        { ar: "اَلْيَوْمَ الْخَمِيسُ", latin: "al-yawma l-khamīs", en: "today is Thursday", sv: "idag är det torsdag" },
      ],
    },
  ],
  "months": [
    {
      title: { en: "Two sets of names", sv: "Två uppsättningar namn", ar: "تسميتان للأشهر" },
      text: { en: "Egypt, the Gulf and North Africa use names like January (يَنَايِرُ). Syria, Lebanon, Jordan, Palestine and Iraq use old Syriac names (كَانُونُ الثَّانِي). Both are correct Fusha, and newspapers often print both: يَنَايِرُ / كَانُونُ الثَّانِي.", sv: "Egypten, Gulfen och Nordafrika använder namn som liknar januari (يَنَايِرُ). Syrien, Libanon, Jordanien, Palestina och Irak använder gamla syriska namn (كَانُونُ الثَّانِي). Båda är korrekt fusha, och tidningar skriver ofta båda: يَنَايِرُ / كَانُونُ الثَّانِي.", ar: "في مصرَ والخليجِ والمغربِ العربيِّ أسماءٌ مثلُ يَنَايِرُ، وفي سوريا ولبنانَ والأردنِّ وفلسطينَ والعراقِ أسماءٌ سريانيّةٌ قديمةٌ مثلُ كَانُونُ الثَّانِي. كلتاهما فصيحةٌ، وتكتبُهما الصحفُ معاً أحياناً." },
      examples: [
      ],
    },
    {
      title: { en: "“In March”", sv: "”I mars”", ar: "«في شهر مارس»" },
      text: { en: "Use فِي (in), with or without the word شَهْر (month): فِي شَهْرِ مَارِسَ or فِي مَارِسَ.", sv: "Använd فِي (i), med eller utan ordet شَهْر (månad): فِي شَهْرِ مَارِسَ eller فِي مَارِسَ.", ar: "نستعملُ فِي مع كلمةِ شَهْر أو بدونِها: فِي شَهْرِ مَارِسَ، فِي مَارِسَ." },
      examples: [
        { ar: "فِي شَهْرِ مَارِسَ", latin: "fī shahri māris", en: "in (the month of) March", sv: "i (månaden) mars" },
      ],
    },
    {
      title: { en: "Saying a date", sv: "Säga ett datum", ar: "قراءة التاريخ" },
      text: { en: "Write day, month, year: ٥ مَايُو ٢٠٢٧. When you say it, the day is an ordinal (“the fifth”): اَلْخَامِسُ مِنْ مَايُو, the fifth of May.", sv: "Skriv dag, månad, år: ٥ مَايُو ٢٠٢٧. När man säger det blir dagen ett ordningstal (”den femte”): اَلْخَامِسُ مِنْ مَايُو, den femte maj.", ar: "نكتبُ اليومَ ثمّ الشهرَ ثمّ السنةَ: ٥ مَايُو ٢٠٢٧، ونقرأُ اليومَ عدداً ترتيبيّاً: اَلْخَامِسُ مِنْ مَايُو." },
      examples: [
        { ar: "اَلْخَامِسُ مِنْ مَايُو", latin: "al-khāmisu min māyū", en: "the fifth of May", sv: "den femte maj" },
      ],
    },
    {
      title: { en: "The Islamic calendar", sv: "Den islamiska kalendern", ar: "التقويم الهجري" },
      text: { en: "There is also the Hijri (lunar) calendar, with months like رَمَضَانُ. You will see it in religious and some official dates, often next to the other date.", sv: "Det finns också den hijriska månkalendern, med månader som رَمَضَانُ. Den syns i religiösa och vissa officiella datum, ofta bredvid det andra datumet.", ar: "وهناك التقويمُ الهجريُّ القمريُّ وفيه أشهرٌ مثلُ رَمَضَانُ، ويُستعمَلُ في المناسباتِ الدينيّةِ وبعضِ التواريخِ الرسميّةِ." },
      examples: [
        { ar: "رَمَضَانُ", latin: "ramaḍān", en: "Ramadan", sv: "ramadan" },
      ],
    },
  ],
  "verbs": [
    {
      title: { en: "Three-letter roots", sv: "Rötter med tre bokstäver", ar: "الجذر الثلاثي" },
      text: { en: "Most Arabic words grow from a root of three letters. ك ت ب carries the idea of writing: كَتَبَ he wrote, كِتَابٌ book, مَكْتَبٌ office, desk.", sv: "De flesta arabiska ord växer ur en rot med tre bokstäver. ك ت ب bär idén om att skriva: كَتَبَ han skrev, كِتَابٌ bok, مَكْتَبٌ kontor, skrivbord.", ar: "أكثرُ الكلماتِ العربيّةِ مشتقّةٌ من جذرٍ ثلاثيٍّ. فالجذرُ ك ت ب يدلُّ على الكتابةِ: كَتَبَ، كِتَابٌ، مَكْتَبٌ." },
      examples: [
        { ar: "مَكْتَبٌ", latin: "maktab", en: "office, desk", sv: "kontor, skrivbord" },
      ],
    },
    {
      title: { en: "The dictionary form", sv: "Ordboksformen", ar: "صيغة المعجم" },
      text: { en: "Verbs are listed by their past “he” form: كَتَبَ means “he wrote” and also stands for “to write”. Next to it you learn the present “he” form: يَكْتُبُ he writes.", sv: "Verb anges med dåtidsformen för ”han”: كَتَبَ betyder ”han skrev” och står också för ”att skriva”. Bredvid lär man sig nutidsformen för ”han”: يَكْتُبُ han skriver.", ar: "يُذكَرُ الفعلُ في المعجمِ بصيغةِ الماضي للغائبِ: كَتَبَ، ومعه المضارعُ: يَكْتُبُ." },
      examples: [
        { ar: "كَتَبَ، يَكْتُبُ", latin: "kataba, yaktubu", en: "he wrote, he writes", sv: "han skrev, han skriver" },
      ],
    },
    {
      title: { en: "Past: endings show who", sv: "Dåtid: ändelsen visar vem", ar: "الماضي: اللاحقة تدلّ على الفاعل" },
      text: { en: "In the past, an ending is added to the root: -tu I, -ta you (man), -ti you (woman), -a he, -at she, -nā we, -tum you (plural), -ū they. كَتَبْتُ = I wrote.", sv: "I dåtid läggs en ändelse till roten: -tu jag, -ta du (man), -ti du (kvinna), -a han, -at hon, -nā vi, -tum ni, -ū de. كَتَبْتُ = jag skrev.", ar: "في الماضي نُضيفُ لاحقةً إلى الجذرِ: ـتُ أنا، ـتَ أنتَ، ـتِ أنتِ، ـَ هو، ـَتْ هي، ـنَا نحن، ـتُمْ أنتم، ـُوا هم: كَتَبْتُ." },
      examples: [
        { ar: "كَتَبْنَا", latin: "katabnā", en: "we wrote", sv: "vi skrev" },
      ],
    },
    {
      title: { en: "Present: a letter in front", sv: "Nutid: en bokstav framför", ar: "المضارع: حرف في أوّله" },
      text: { en: "In the present, a letter goes in front: أَ I, تَ you or she, يَ he or they, نَ we. Three forms also add an ending: تَكْتُبِينَ you (woman), تَكْتُبُونَ you (plural), يَكْتُبُونَ they.", sv: "I nutid sätts en bokstav framför: أَ jag, تَ du eller hon, يَ han eller de, نَ vi. Tre former får också en ändelse: تَكْتُبِينَ du (kvinna), تَكْتُبُونَ ni, يَكْتُبُونَ de.", ar: "في المضارعِ نُضيفُ حرفاً في أوّلِه: أَ لأنا، تَ لأنتَ وهي، يَ لهو وهم، نَ لنحن، وتُضافُ لاحقةٌ في: تَكْتُبِينَ، تَكْتُبُونَ، يَكْتُبُونَ." },
      examples: [
        { ar: "نَكْتُبُ", latin: "naktubu", en: "we write", sv: "vi skriver" },
      ],
    },
    {
      title: { en: "The vowel in the middle", sv: "Vokalen i mitten", ar: "حركة عين المضارع" },
      text: { en: "In the present, the vowel on the second root letter differs from verb to verb: يَكْتُبُ (u), يَذْهَبُ (a), يَجْلِسُ (i). There is no rule to guess it, so learn the past and present together.", sv: "I nutid skiljer sig vokalen på rotens andra bokstav mellan verben: يَكْتُبُ (u), يَذْهَبُ (a), يَجْلِسُ (i). Den går inte att gissa, så lär dig dåtid och nutid tillsammans.", ar: "تختلفُ حركةُ الحرفِ الثاني في المضارعِ من فعلٍ إلى آخرَ: يَكْتُبُ، يَذْهَبُ، يَجْلِسُ، ولذلك نحفظُ الماضيَ والمضارعَ معاً." },
      examples: [
        { ar: "جَلَسَ، يَجْلِسُ", latin: "jalasa, yajlisu", en: "he sat, he sits", sv: "han satt, han sitter" },
      ],
    },
    {
      title: { en: "No pronoun needed", sv: "Inget pronomen behövs", ar: "لا حاجة إلى الضمير" },
      text: { en: "The verb already shows who, so أَنَا, هُوَ… are usually left out: ذَهَبْتُ إِلَى السُّوقِ = I went to the market.", sv: "Verbet visar redan vem, så أَنَا, هُوَ … utelämnas oftast: ذَهَبْتُ إِلَى السُّوقِ = jag gick till marknaden.", ar: "الفعلُ يدلُّ على فاعلِه، فلا نذكرُ الضميرَ عادةً: ذَهَبْتُ إِلَى السُّوقِ." },
      examples: [
        { ar: "ذَهَبْتُ إِلَى السُّوقِ", latin: "dhahabtu ila s-sūq", en: "I went to the market", sv: "jag gick till marknaden" },
      ],
    },
    {
      title: { en: "Future and “not”", sv: "Framtid och ”inte”", ar: "المستقبل والنفي" },
      text: { en: "Put سَـ in front of the present for the future: سَأَكْتُبُ I will write. Put لَا before the present for “not”: لَا أَكْتُبُ I don't write.", sv: "Sätt سَـ framför nutid för framtid: سَأَكْتُبُ jag ska skriva. Sätt لَا före nutid för ”inte”: لَا أَكْتُبُ jag skriver inte.", ar: "نُدخِلُ السينَ على المضارعِ للمستقبلِ: سَأَكْتُبُ، ونَنفيه بـ لَا: لَا أَكْتُبُ." },
      examples: [
        { ar: "سَأَكْتُبُ", latin: "sa-aktubu", en: "I will write", sv: "jag ska skriva" },
        { ar: "لَا أَكْتُبُ", latin: "lā aktubu", en: "I don’t write", sv: "jag skriver inte" },
      ],
    },
  ],
};

export function guideFor(id: string): GuideStep[] {
  return GUIDES[id] ?? [];
}
