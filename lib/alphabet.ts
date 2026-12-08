export type Letter = {
  char: string;
  name: string; // Arabic name of the letter
  nameLatin: string;
  sound: string; // Latin symbol used in this course
  joins: boolean; // false for the six letters that never join to the following letter
  hint: { en: string; sv: string; ar: string };
  example: { ar: string; latin: string; en: string; sv: string };
};

const L = (
  char: string,
  name: string,
  nameLatin: string,
  sound: string,
  joins: boolean,
  hint: [string, string, string],
  example: [string, string, string, string],
): Letter => ({
  char,
  name,
  nameLatin,
  sound,
  joins,
  hint: { en: hint[0], sv: hint[1], ar: hint[2] },
  example: { ar: example[0], latin: example[1], en: example[2], sv: example[3] },
});

/** All 28 letters, in the order used by the curriculum. */
export const ALPHABET: Letter[] = [
  L('ا', 'ألف', 'alif', 'ā / a', false, ['Long “aa”, or carries a vowel at the start of a word', 'Långt ”aa”, eller bär en vokal i början av ord', 'ألف ممدودة، أو بتحمل حركة بأول الكلمة'], ['أنا', 'ana', 'I', 'jag']),
  L('ب', 'باء', 'bā', 'b', true, ['Like English b', 'Som svenskt b', 'متل b'], ['بيت', 'bēt', 'house', 'hus']),
  L('ت', 'تاء', 'tā', 't', true, ['Like English t', 'Som svenskt t', 'متل t'], ['تفاحة', 'tuffāḥa', 'apple', 'äpple']),
  L('ث', 'ثاء', 'thā', 'th', true, ['“th” as in think. In Syrian speech usually said t or s', '”th” som engelska think. På syriska oftast t eller s', 'متل th بالإنكليزي، وبالسوري غالباً منلفظه ت أو س'], ['ثوم', 'tōm', 'garlic', 'vitlök']),
  L('ج', 'جيم', 'jīm', 'j', true, ['In Syria like the s in “measure” (zh)', 'På syriska som franskt j (zh)', 'بالسوري متل j الفرنسية'], ['جبنة', 'jebne', 'cheese', 'ost']),
  L('ح', 'حاء', 'ḥā', 'ḥ', true, ['A breathy h from the throat, like fogging glass', 'Ett väsande h från halsen, som när man immar en ruta', 'هاء قوية من الحلق'], ['حليب', 'ḥalīb', 'milk', 'mjölk']),
  L('خ', 'خاء', 'khā', 'kh', true, ['Like ch in Scottish “loch”', 'Som tyskt ch i ”Bach”', 'متل ch الألمانية'], ['خبز', 'khebez', 'bread', 'bröd']),
  L('د', 'دال', 'dāl', 'd', false, ['Like English d', 'Som svenskt d', 'متل d'], ['دكّان', 'dukkān', 'small shop', 'liten affär']),
  L('ذ', 'ذال', 'dhāl', 'dh', false, ['“th” as in this. In Syrian speech usually d or z', '”th” som engelska this. På syriska oftast d eller z', 'متل th بكلمة this، وبالسوري غالباً د أو ز'], ['ذهب', 'dahab', 'gold', 'guld']),
  L('ر', 'راء', 'rā', 'r', false, ['A rolled r', 'Ett rullande r', 'راء مرقّقة أو مفخّمة'], ['راس', 'rās', 'head', 'huvud']),
  L('ز', 'زاي', 'zāy', 'z', false, ['Like English z', 'Som engelskt z (tonande s)', 'متل z'], ['زيت', 'zēt', 'oil', 'olja']),
  L('س', 'سين', 'sīn', 's', true, ['Like English s', 'Som svenskt s', 'متل s'], ['سيارة', 'sayyāra', 'car', 'bil']),
  L('ش', 'شين', 'shīn', 'sh', true, ['Like English sh', 'Som sj-ljud / engelskt sh', 'متل sh'], ['شاي', 'shāy', 'tea', 'te']),
  L('ص', 'صاد', 'ṣād', 'ṣ', true, ['A heavy s, with the tongue low', 'Ett tungt, mörkt s', 'سين مفخّمة'], ['صباح', 'ṣabāḥ', 'morning', 'morgon']),
  L('ض', 'ضاد', 'ḍād', 'ḍ', true, ['A heavy d', 'Ett tungt, mörkt d', 'دال مفخّمة'], ['ضو', 'ḍaw', 'light', 'ljus']),
  L('ط', 'طاء', 'ṭā', 'ṭ', true, ['A heavy t', 'Ett tungt, mörkt t', 'تاء مفخّمة'], ['طاولة', 'ṭāwle', 'table', 'bord']),
  L('ظ', 'ظاء', 'ẓā', 'ẓ', true, ['A heavy z in Syrian speech', 'Ett tungt z på syriska', 'بالسوري زاي مفخّمة'], ['ظرف', 'ẓarf', 'envelope', 'kuvert']),
  L('ع', 'عين', 'ʿayn', 'ʿ', true, ['A squeeze deep in the throat. Hard at first, keep listening', 'Ett tryck djupt i halsen. Svårt i början, fortsätt lyssna', 'صوت من عمق الحلق'], ['عيلة', 'ʿēle', 'family', 'familj']),
  L('غ', 'غين', 'ghayn', 'gh', true, ['Like a French r, gargled', 'Som ett franskt skorrande r', 'متل r الفرنسية'], ['غرفة', 'ghurfe', 'room', 'rum']),
  L('ف', 'فاء', 'fā', 'f', true, ['Like English f', 'Som svenskt f', 'متل f'], ['فنجان', 'fenjān', 'cup', 'kopp']),
  L('ق', 'قاف', 'qāf', 'ʾ / q', true, ['In Damascus a glottal stop (ʾ), as in “uh-oh”. Elsewhere a deep k (q)', 'I Damaskus ett glottalt stopp (ʾ). På andra håll ett djupt k (q)', 'بالشام منلفظها همزة، وبمناطق تانية قاف'], ['قهوة', 'ʾahwe', 'coffee', 'kaffe']),
  L('ك', 'كاف', 'kāf', 'k', true, ['Like English k', 'Som svenskt k', 'متل k'], ['كتاب', 'ktāb', 'book', 'bok']),
  L('ل', 'لام', 'lām', 'l', true, ['Like English l', 'Som svenskt l', 'متل l'], ['ليمون', 'lēmūn', 'lemon', 'citron']),
  L('م', 'ميم', 'mīm', 'm', true, ['Like English m', 'Som svenskt m', 'متل m'], ['مي', 'mayy', 'water', 'vatten']),
  L('ن', 'نون', 'nūn', 'n', true, ['Like English n', 'Som svenskt n', 'متل n'], ['نار', 'nār', 'fire', 'eld']),
  L('ه', 'هاء', 'hā', 'h', true, ['Like English h', 'Som svenskt h', 'متل h'], ['هون', 'hōn', 'here', 'här']),
  L('و', 'واو', 'wāw', 'w / ū / ō', false, ['w, or a long ū / ō vowel', 'w, eller en lång ū / ō', 'واو، أو مدّ ū / ō'], ['ورد', 'ward', 'roses', 'rosor']),
  L('ي', 'ياء', 'yā', 'y / ī / ē', true, ['y, or a long ī / ē vowel', 'j, eller en lång ī / ē', 'ياء، أو مدّ ī / ē'], ['يوم', 'yōm', 'day', 'dag']),
];

const TATWEEL = '\u0640'; // connecting stroke (ـ) so joined shapes are visible

/** The four positional shapes, shown with a tatweel so the joins are visible. */
export function forms(l: Letter) {
  return {
    isolated: l.char,
    initial: l.joins ? l.char + TATWEEL : l.char,
    medial: l.joins ? TATWEEL + l.char + TATWEEL : TATWEEL + l.char,
    final: TATWEEL + l.char,
  };
}

export function letterById(char: string) {
  return ALPHABET.find((l) => l.char === char);
}

/** Latin spelling key used across the course. Kept short and consistent. */
export const LATIN_GUIDE: { sym: string; ar: string; en: string; sv: string }[] = [
  { sym: 'ā ī ū', ar: 'ا ي و', en: 'Long vowels: hold them a little longer', sv: 'Långa vokaler: håll ut dem lite längre' },
  { sym: 'ē ō', ar: 'ي و', en: 'Syrian long e and o (bēt “house”, yōm “day”)', sv: 'Syriskt långt e och o (bēt ”hus”, yōm ”dag”)' },
  { sym: 'e', ar: 'ـة', en: 'Short final e for many feminine words (jebne)', sv: 'Kort e i slutet av många feminina ord (jebne)' },
  { sym: 'ḥ', ar: 'ح', en: 'Breathy throat h', sv: 'Väsande h från halsen' },
  { sym: 'kh', ar: 'خ', en: 'ch as in “loch”', sv: 'ch som i ”Bach”' },
  { sym: 'gh', ar: 'غ', en: 'Gargled French-style r', sv: 'Skorrande franskt r' },
  { sym: 'sh', ar: 'ش', en: 'sh as in “shop”', sv: 'sj-ljud' },
  { sym: 'j', ar: 'ج', en: 's in “measure” (Syrian)', sv: 'franskt j (syriska)' },
  { sym: 'ʿ', ar: 'ع', en: 'ʿayn, a squeeze in the throat', sv: 'ʿayn, ett tryck i halsen' },
  { sym: 'ʾ', ar: 'ء / ق', en: 'Glottal stop, the break in “uh-oh”. Damascene ق is said this way', sv: 'Glottalt stopp, som i ”oj-oj”. ق uttalas så i Damaskus' },
  { sym: 'ṣ ḍ ṭ ẓ', ar: 'ص ض ط ظ', en: 'Heavy versions of s, d, t, z', sv: 'Tunga varianter av s, d, t, z' },
  { sym: 'th dh', ar: 'ث ذ', en: 'Standard Arabic sounds. Syrians usually say t/s and d/z', sv: 'Standardarabiska ljud. Syrier säger oftast t/s och d/z' },
  { sym: 'double letter', ar: 'ّ', en: 'A doubled consonant is held longer (tuffāḥa)', sv: 'Dubbelkonsonant hålls längre (tuffāḥa)' },
];
