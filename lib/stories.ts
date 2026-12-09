import type { Tri } from './lesson-helpers';

/**
 * Short graded stories in Modern Standard Arabic (Fusha), fully vowelled.
 * Each sentence has its own recording (`storyLineId`). Words listed in a
 * story's glossary can be tapped in the reader to show their meaning.
 * Draft content: needs review by an Arabic teacher.
 */

export type StoryLine = { ar: string; latin: string; en: string; sv: string };
export type Gloss = { ar: string; latin: string; en: string; sv: string };
export type Story = {
  id: string;
  title: Tri;
  /** Shown on the story list. */
  blurb: Tri;
  lines: StoryLine[];
  /** Keyed by the word exactly as written in the text, without punctuation. */
  glossary: Record<string, Gloss>;
};

const s = (ar: string, latin: string, en: string, sv: string): StoryLine => ({ ar, latin, en, sv });

function story(slug: string, title: Tri, blurb: Tri, lines: StoryLine[], glossary: [string, string, string, string][]): Story {
  return {
    id: `story-${slug}`,
    title,
    blurb,
    lines,
    glossary: Object.fromEntries(glossary.map(([ar, latin, en, sv]) => [ar, { ar, latin, en, sv }])),
  };
}

export const storyLineId = (storyId: string, i: number) => `${storyId}.s${i}`;

/** A word as it appears in the text, without the punctuation around it. */
export const bareWord = (token: string) => token.replace(/[.,،؛:!?؟«»"()]/g, '');

export const STORIES: Story[] = [
  story(
    'market',
    { en: 'Sami at the market', sv: 'Sami på marknaden', ar: 'سامي في السوق' },
    { en: 'Sami buys breakfast.', sv: 'Sami köper frukost.', ar: 'سامي يشتري الفطور.' },
    [
      s('ذَهَبَ سَامِي إِلَى السُّوقِ صَبَاحًا.', 'dhahaba sāmī ilā s-sūqi ṣabāḥan.', 'Sami went to the market in the morning.', 'Sami gick till marknaden på morgonen.'),
      s('اِشْتَرَى خُبْزًا وَتُفَّاحًا وَحَلِيبًا.', 'ishtarā khubzan wa-tuffāḥan wa-ḥalīban.', 'He bought bread, apples and milk.', 'Han köpte bröd, äpplen och mjölk.'),
      s('سَأَلَ البَائِعَ: «كَمِ الثَّمَنُ؟»', 'saʾala l-bāʾiʿa: «kami th-thamanu?»', 'He asked the seller: “How much is it?”', 'Han frågade försäljaren: ”Vad kostar det?”'),
      s('قَالَ البَائِعُ: «خَمْسَةُ دَنَانِيرَ.»', 'qāla l-bāʾiʿu: «khamsatu danānīra.»', 'The seller said: “Five dinars.”', 'Försäljaren sa: ”Fem dinarer.”'),
      s('دَفَعَ سَامِي وَشَكَرَ البَائِعَ.', 'dafaʿa sāmī wa-shakara l-bāʾiʿa.', 'Sami paid and thanked the seller.', 'Sami betalade och tackade försäljaren.'),
      s('ثُمَّ رَجَعَ إِلَى البَيْتِ سَعِيدًا.', 'thumma rajaʿa ilā l-bayti saʿīdan.', 'Then he went back home happy.', 'Sedan gick han glad hem igen.'),
    ],
    [
      ['ذَهَبَ', 'dhahaba', 'went', 'gick'],
      ['سَامِي', 'sāmī', 'Sami (a name)', 'Sami (ett namn)'],
      ['إِلَى', 'ilā', 'to', 'till'],
      ['السُّوقِ', 'as-sūqi', 'the market', 'marknaden'],
      ['صَبَاحًا', 'ṣabāḥan', 'in the morning', 'på morgonen'],
      ['اِشْتَرَى', 'ishtarā', 'he bought', 'han köpte'],
      ['خُبْزًا', 'khubzan', 'bread', 'bröd'],
      ['وَتُفَّاحًا', 'wa-tuffāḥan', 'and apples', 'och äpplen'],
      ['وَحَلِيبًا', 'wa-ḥalīban', 'and milk', 'och mjölk'],
      ['سَأَلَ', 'saʾala', 'he asked', 'han frågade'],
      ['البَائِعَ', 'al-bāʾiʿa', 'the seller', 'försäljaren'],
      ['البَائِعُ', 'al-bāʾiʿu', 'the seller', 'försäljaren'],
      ['كَمِ', 'kam', 'how much', 'hur mycket'],
      ['الثَّمَنُ', 'ath-thamanu', 'the price', 'priset'],
      ['قَالَ', 'qāla', 'he said', 'han sa'],
      ['خَمْسَةُ', 'khamsatu', 'five', 'fem'],
      ['دَنَانِيرَ', 'danānīra', 'dinars (money)', 'dinarer (pengar)'],
      ['دَفَعَ', 'dafaʿa', 'he paid', 'han betalade'],
      ['وَشَكَرَ', 'wa-shakara', 'and he thanked', 'och han tackade'],
      ['ثُمَّ', 'thumma', 'then', 'sedan'],
      ['رَجَعَ', 'rajaʿa', 'he went back', 'han gick tillbaka'],
      ['البَيْتِ', 'al-bayti', 'the house, home', 'huset, hem'],
      ['سَعِيدًا', 'saʿīdan', 'happy', 'glad'],
    ],
  ),
  story(
    'cat',
    { en: 'Layla’s cat', sv: 'Laylas katt', ar: 'قطة ليلى' },
    { en: 'Meet Lulu, a small white cat.', sv: 'Möt Lulu, en liten vit katt.', ar: 'تعرّف إلى لولو، قطة صغيرة بيضاء.' },
    [
      s('عِنْدَ لَيْلَى قِطَّةٌ صَغِيرَةٌ.', 'ʿinda laylā qiṭṭatun ṣaghīratun.', 'Layla has a small cat.', 'Layla har en liten katt.'),
      s('اِسْمُ القِطَّةِ لُولُو.', 'ismu l-qiṭṭati lūlū.', 'The cat’s name is Lulu.', 'Kattens namn är Lulu.'),
      s('لُولُو بَيْضَاءُ، وَعَيْنَاهَا زَرْقَاوَانِ.', 'lūlū bayḍāʾu, wa-ʿaynāhā zarqāwāni.', 'Lulu is white, and her eyes are blue.', 'Lulu är vit, och hennes ögon är blå.'),
      s('تُحِبُّ لُولُو الحَلِيبَ وَالسَّمَكَ.', 'tuḥibbu lūlū l-ḥalība wa-s-samaka.', 'Lulu loves milk and fish.', 'Lulu älskar mjölk och fisk.'),
      s('فِي اللَّيْلِ تَنَامُ عَلَى سَرِيرِ لَيْلَى.', 'fī l-layli tanāmu ʿalā sarīri laylā.', 'At night she sleeps on Layla’s bed.', 'På natten sover hon på Laylas säng.'),
      s('لَيْلَى تُحِبُّ قِطَّتَهَا كَثِيرًا.', 'laylā tuḥibbu qiṭṭatahā kathīran.', 'Layla loves her cat very much.', 'Layla älskar sin katt väldigt mycket.'),
    ],
    [
      ['عِنْدَ', 'ʿinda', 'has (lit. “at”)', 'har (ordagrant ”hos”)'],
      ['لَيْلَى', 'laylā', 'Layla (a name)', 'Layla (ett namn)'],
      ['قِطَّةٌ', 'qiṭṭatun', 'a cat', 'en katt'],
      ['صَغِيرَةٌ', 'ṣaghīratun', 'small', 'liten'],
      ['اِسْمُ', 'ismu', 'name (of)', 'namn (på)'],
      ['القِطَّةِ', 'al-qiṭṭati', 'the cat', 'katten'],
      ['لُولُو', 'lūlū', 'Lulu (a name)', 'Lulu (ett namn)'],
      ['بَيْضَاءُ', 'bayḍāʾu', 'white', 'vit'],
      ['وَعَيْنَاهَا', 'wa-ʿaynāhā', 'and her eyes', 'och hennes ögon'],
      ['زَرْقَاوَانِ', 'zarqāwāni', 'blue (both)', 'blå (båda)'],
      ['تُحِبُّ', 'tuḥibbu', 'she loves', 'hon älskar'],
      ['الحَلِيبَ', 'al-ḥalība', 'milk', 'mjölk'],
      ['وَالسَّمَكَ', 'wa-s-samaka', 'and fish', 'och fisk'],
      ['فِي', 'fī', 'in', 'i'],
      ['اللَّيْلِ', 'al-layli', 'the night', 'natten'],
      ['تَنَامُ', 'tanāmu', 'she sleeps', 'hon sover'],
      ['عَلَى', 'ʿalā', 'on', 'på'],
      ['سَرِيرِ', 'sarīri', 'bed (of)', 'säng (till)'],
      ['قِطَّتَهَا', 'qiṭṭatahā', 'her cat', 'sin katt'],
      ['كَثِيرًا', 'kathīran', 'very much, a lot', 'väldigt mycket'],
    ],
  ),
  story(
    'rain',
    { en: 'A rainy day', sv: 'En regnig dag', ar: 'يوم ممطر' },
    { en: 'Omar shares his umbrella.', sv: 'Omar delar sitt paraply.', ar: 'عمر يتقاسم مظلّته مع صديقه.' },
    [
      s('اِسْتَيْقَظَ عُمَرُ مُبَكِّرًا.', 'istayqaẓa ʿumaru mubakkiran.', 'Omar woke up early.', 'Omar vaknade tidigt.'),
      s('نَظَرَ مِنَ النَّافِذَةِ فَرَأَى المَطَرَ.', 'naẓara mina n-nāfidhati fa-raʾā l-maṭara.', 'He looked out of the window and saw the rain.', 'Han tittade ut genom fönstret och såg regnet.'),
      s('لَبِسَ مِعْطَفَهُ وَأَخَذَ مِظَلَّتَهُ.', 'labisa miʿṭafahu wa-akhadha miẓallatahu.', 'He put on his coat and took his umbrella.', 'Han tog på sig rocken och tog sitt paraply.'),
      s('مَشَى إِلَى المَدْرَسَةِ بِبُطْءٍ.', 'mashā ilā l-madrasati bi-buṭʾin.', 'He walked slowly to school.', 'Han gick långsamt till skolan.'),
      s('فِي الطَّرِيقِ رَأَى صَدِيقَهُ زَيْدًا بِلَا مِظَلَّةٍ.', 'fī ṭ-ṭarīqi raʾā ṣadīqahu zaydan bilā miẓallatin.', 'On the way he saw his friend Zaid without an umbrella.', 'På vägen såg han sin vän Zaid utan paraply.'),
      s('فَمَشَيَا مَعًا تَحْتَ مِظَلَّةٍ وَاحِدَةٍ.', 'fa-mashayā maʿan taḥta miẓallatin wāḥidatin.', 'So they walked together under one umbrella.', 'Så de gick tillsammans under ett paraply.'),
    ],
    [
      ['اِسْتَيْقَظَ', 'istayqaẓa', 'he woke up', 'han vaknade'],
      ['عُمَرُ', 'ʿumaru', 'Omar (a name)', 'Omar (ett namn)'],
      ['مُبَكِّرًا', 'mubakkiran', 'early', 'tidigt'],
      ['نَظَرَ', 'naẓara', 'he looked', 'han tittade'],
      ['مِنَ', 'mina', 'from, out of', 'från, ut genom'],
      ['النَّافِذَةِ', 'an-nāfidhati', 'the window', 'fönstret'],
      ['فَرَأَى', 'fa-raʾā', 'and he saw', 'och han såg'],
      ['المَطَرَ', 'al-maṭara', 'the rain', 'regnet'],
      ['لَبِسَ', 'labisa', 'he put on (clothes)', 'han tog på sig'],
      ['مِعْطَفَهُ', 'miʿṭafahu', 'his coat', 'sin rock'],
      ['وَأَخَذَ', 'wa-akhadha', 'and he took', 'och han tog'],
      ['مِظَلَّتَهُ', 'miẓallatahu', 'his umbrella', 'sitt paraply'],
      ['مَشَى', 'mashā', 'he walked', 'han gick'],
      ['إِلَى', 'ilā', 'to', 'till'],
      ['المَدْرَسَةِ', 'al-madrasati', 'the school', 'skolan'],
      ['بِبُطْءٍ', 'bi-buṭʾin', 'slowly', 'långsamt'],
      ['فِي', 'fī', 'in, on', 'i, på'],
      ['الطَّرِيقِ', 'aṭ-ṭarīqi', 'the way, the road', 'vägen'],
      ['رَأَى', 'raʾā', 'he saw', 'han såg'],
      ['صَدِيقَهُ', 'ṣadīqahu', 'his friend', 'sin vän'],
      ['زَيْدًا', 'zaydan', 'Zaid (a name)', 'Zaid (ett namn)'],
      ['بِلَا', 'bilā', 'without', 'utan'],
      ['مِظَلَّةٍ', 'miẓallatin', 'an umbrella', 'ett paraply'],
      ['فَمَشَيَا', 'fa-mashayā', 'so they (two) walked', 'så de (två) gick'],
      ['مَعًا', 'maʿan', 'together', 'tillsammans'],
      ['تَحْتَ', 'taḥta', 'under', 'under'],
      ['وَاحِدَةٍ', 'wāḥidatin', 'one', 'ett'],
    ],
  ),
  story(
    'restaurant',
    { en: 'At the restaurant', sv: 'På restaurangen', ar: 'في المطعم' },
    { en: 'Ahmad’s family eats out.', sv: 'Ahmads familj äter ute.', ar: 'عائلة أحمد تتناول العشاء في مطعم.' },
    [
      s('ذَهَبَتْ عَائِلَةُ أَحْمَدَ إِلَى مَطْعَمٍ جَدِيدٍ.', 'dhahabat ʿāʾilatu aḥmada ilā maṭʿamin jadīdin.', 'Ahmad’s family went to a new restaurant.', 'Ahmads familj gick till en ny restaurang.'),
      s('جَلَسُوا قُرْبَ النَّافِذَةِ.', 'jalasū qurba n-nāfidhati.', 'They sat near the window.', 'De satt nära fönstret.'),
      s('طَلَبَ الأَبُ دَجَاجًا وَأَرُزًّا.', 'ṭalaba l-abu dajājan wa-aruzzan.', 'The father ordered chicken and rice.', 'Pappan beställde kyckling och ris.'),
      s('وَطَلَبَتِ الأُمُّ سَلَطَةً وَعَصِيرَ بُرْتُقَالٍ.', 'wa-ṭalabati l-ummu salaṭatan wa-ʿaṣīra burtuqālin.', 'The mother ordered a salad and orange juice.', 'Mamman beställde en sallad och apelsinjuice.'),
      s('أَمَّا أَحْمَدُ فَطَلَبَ مُثَلَّجَاتٍ!', 'ammā aḥmadu fa-ṭalaba muthallajātin!', 'As for Ahmad, he ordered ice cream!', 'Ahmad, han beställde glass!'),
      s('كَانَ الطَّعَامُ لَذِيذًا جِدًّا.', 'kāna ṭ-ṭaʿāmu ladhīdhan jiddan.', 'The food was very tasty.', 'Maten var väldigt god.'),
    ],
    [
      ['ذَهَبَتْ', 'dhahabat', 'went (she / it)', 'gick (hon / den)'],
      ['عَائِلَةُ', 'ʿāʾilatu', 'family (of)', 'familj (till)'],
      ['أَحْمَدَ', 'aḥmada', 'Ahmad (a name)', 'Ahmad (ett namn)'],
      ['أَحْمَدُ', 'aḥmadu', 'Ahmad (a name)', 'Ahmad (ett namn)'],
      ['إِلَى', 'ilā', 'to', 'till'],
      ['مَطْعَمٍ', 'maṭʿamin', 'a restaurant', 'en restaurang'],
      ['جَدِيدٍ', 'jadīdin', 'new', 'ny'],
      ['جَلَسُوا', 'jalasū', 'they sat', 'de satt'],
      ['قُرْبَ', 'qurba', 'near', 'nära'],
      ['النَّافِذَةِ', 'an-nāfidhati', 'the window', 'fönstret'],
      ['طَلَبَ', 'ṭalaba', 'he ordered', 'han beställde'],
      ['الأَبُ', 'al-abu', 'the father', 'pappan'],
      ['دَجَاجًا', 'dajājan', 'chicken', 'kyckling'],
      ['وَأَرُزًّا', 'wa-aruzzan', 'and rice', 'och ris'],
      ['وَطَلَبَتِ', 'wa-ṭalabati', 'and she ordered', 'och hon beställde'],
      ['الأُمُّ', 'al-ummu', 'the mother', 'mamman'],
      ['سَلَطَةً', 'salaṭatan', 'a salad', 'en sallad'],
      ['وَعَصِيرَ', 'wa-ʿaṣīra', 'and juice (of)', 'och juice (av)'],
      ['بُرْتُقَالٍ', 'burtuqālin', 'orange (fruit)', 'apelsin'],
      ['أَمَّا', 'ammā', 'as for', 'vad gäller'],
      ['فَطَلَبَ', 'fa-ṭalaba', 'he ordered', 'han beställde'],
      ['مُثَلَّجَاتٍ', 'muthallajātin', 'ice cream', 'glass'],
      ['كَانَ', 'kāna', 'was', 'var'],
      ['الطَّعَامُ', 'aṭ-ṭaʿāmu', 'the food', 'maten'],
      ['لَذِيذًا', 'ladhīdhan', 'tasty, delicious', 'god, läcker'],
      ['جِدًّا', 'jiddan', 'very', 'väldigt'],
    ],
  ),
  story(
    'friend',
    { en: 'My new friend', sv: 'Min nya vän', ar: 'صديقتي الجديدة' },
    { en: 'Maryam meets Sara from Sweden.', sv: 'Maryam träffar Sara från Sverige.', ar: 'مريم تتعرّف إلى سارة من السويد.' },
    [
      s('اِسْمِي مَرْيَمُ، وَأَنَا طَالِبَةٌ.', 'ismī maryamu, wa-anā ṭālibatun.', 'My name is Maryam, and I am a student.', 'Jag heter Maryam, och jag är elev.'),
      s('فِي صَفِّي طَالِبَةٌ جَدِيدَةٌ اِسْمُهَا سَارَةُ.', 'fī ṣaffī ṭālibatun jadīdatun ismuhā sāratu.', 'In my class there is a new student called Sara.', 'I min klass finns en ny elev som heter Sara.'),
      s('سَارَةُ مِنَ السُّوَيْدِ، وَهِيَ تَتَعَلَّمُ العَرَبِيَّةَ.', 'sāratu mina s-suwaydi, wa-hiya tataʿallamu l-ʿarabiyyata.', 'Sara is from Sweden, and she is learning Arabic.', 'Sara kommer från Sverige, och hon lär sig arabiska.'),
      s('سَاعَدْتُهَا فِي الدَّرْسِ، وَهِيَ عَلَّمَتْنِي كَلِمَاتٍ سُوَيْدِيَّةً.', 'sāʿadtuhā fī d-darsi, wa-hiya ʿallamatnī kalimātin suwaydiyyatan.', 'I helped her in the lesson, and she taught me some Swedish words.', 'Jag hjälpte henne på lektionen, och hon lärde mig några svenska ord.'),
      s('الآنَ نَحْنُ صَدِيقَتَانِ.', 'al-āna naḥnu ṣadīqatāni.', 'Now we are friends.', 'Nu är vi vänner.'),
      s('كُلَّ يَوْمٍ نَتَعَلَّمُ شَيْئًا جَدِيدًا.', 'kulla yawmin nataʿallamu shayʾan jadīdan.', 'Every day we learn something new.', 'Varje dag lär vi oss något nytt.'),
    ],
    [
      ['اِسْمِي', 'ismī', 'my name', 'mitt namn'],
      ['مَرْيَمُ', 'maryamu', 'Maryam (a name)', 'Maryam (ett namn)'],
      ['وَأَنَا', 'wa-anā', 'and I', 'och jag'],
      ['طَالِبَةٌ', 'ṭālibatun', 'a student (f)', 'en elev (k)'],
      ['فِي', 'fī', 'in', 'i'],
      ['صَفِّي', 'ṣaffī', 'my class', 'min klass'],
      ['جَدِيدَةٌ', 'jadīdatun', 'new', 'ny'],
      ['اِسْمُهَا', 'ismuhā', 'her name (is)', 'hennes namn (är)'],
      ['سَارَةُ', 'sāratu', 'Sara (a name)', 'Sara (ett namn)'],
      ['مِنَ', 'mina', 'from', 'från'],
      ['السُّوَيْدِ', 'as-suwaydi', 'Sweden', 'Sverige'],
      ['وَهِيَ', 'wa-hiya', 'and she', 'och hon'],
      ['تَتَعَلَّمُ', 'tataʿallamu', 'she is learning', 'hon lär sig'],
      ['العَرَبِيَّةَ', 'al-ʿarabiyyata', 'Arabic', 'arabiska'],
      ['سَاعَدْتُهَا', 'sāʿadtuhā', 'I helped her', 'jag hjälpte henne'],
      ['الدَّرْسِ', 'ad-darsi', 'the lesson', 'lektionen'],
      ['عَلَّمَتْنِي', 'ʿallamatnī', 'she taught me', 'hon lärde mig'],
      ['كَلِمَاتٍ', 'kalimātin', 'words', 'ord'],
      ['سُوَيْدِيَّةً', 'suwaydiyyatan', 'Swedish', 'svenska'],
      ['الآنَ', 'al-āna', 'now', 'nu'],
      ['نَحْنُ', 'naḥnu', 'we', 'vi'],
      ['صَدِيقَتَانِ', 'ṣadīqatāni', 'two friends (f)', 'två vänner (k)'],
      ['كُلَّ', 'kulla', 'every', 'varje'],
      ['يَوْمٍ', 'yawmin', 'day', 'dag'],
      ['نَتَعَلَّمُ', 'nataʿallamu', 'we learn', 'vi lär oss'],
      ['شَيْئًا', 'shayʾan', 'something', 'något'],
      ['جَدِيدًا', 'jadīdan', 'new', 'nytt'],
    ],
  ),
];

export function getStory(id: string) {
  return STORIES.find((x) => x.id === id);
}
