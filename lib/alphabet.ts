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
  L('ا', 'ألف', 'alif', 'ā / a', false, ['Long “aa”, or carries a vowel at the start of a word', 'Långt ”aa”, eller bär en vokal i början av ord', 'مدّ بالألف، أو تحمل الهمزة وحركتها في أول الكلمة'], ['أنا', 'ana', 'I', 'jag']),
  L('ب', 'باء', 'bāʾ', 'b', true, ['Like English b', 'Som svenskt b', 'مثل b'], ['بيت', 'bayt', 'house', 'hus']),
  L('ت', 'تاء', 'tāʾ', 't', true, ['Like English t', 'Som svenskt t', 'مثل t'], ['تفّاحة', 'tuffāḥa', 'apple', 'äpple']),
  L('ث', 'ثاء', 'thāʾ', 'th', true, ['“th” as in think', '”th” som engelska think', 'مثل th في كلمة think'], ['ثوم', 'thūm', 'garlic', 'vitlök']),
  L('ج', 'جيم', 'jīm', 'j', true, ['Like j in “jam”', 'Som engelskt j i ”jam” (dj)', 'مثل j في كلمة jam'], ['جبن', 'jubn', 'cheese', 'ost']),
  L('ح', 'حاء', 'ḥāʾ', 'ḥ', true, ['A breathy h from the throat, like fogging glass', 'Ett väsande h från halsen, som när man immar en ruta', 'هاء قوية من وسط الحلق'], ['حليب', 'ḥalīb', 'milk', 'mjölk']),
  L('خ', 'خاء', 'khāʾ', 'kh', true, ['Like ch in Scottish “loch”', 'Som tyskt ch i ”Bach”', 'مثل ch الألمانية'], ['خبز', 'khubz', 'bread', 'bröd']),
  L('د', 'دال', 'dāl', 'd', false, ['Like English d', 'Som svenskt d', 'مثل d'], ['دكّان', 'dukkān', 'small shop', 'liten affär']),
  L('ذ', 'ذال', 'dhāl', 'dh', false, ['“th” as in this', '”th” som engelska this', 'مثل th في كلمة this'], ['ذهب', 'dhahab', 'gold', 'guld']),
  L('ر', 'راء', 'rāʾ', 'r', false, ['A rolled r', 'Ett rullande r', 'راء مكرّرة'], ['رأس', 'raʾs', 'head', 'huvud']),
  L('ز', 'زاي', 'zāy', 'z', false, ['Like English z', 'Som engelskt z (tonande s)', 'مثل z'], ['زيت', 'zayt', 'oil', 'olja']),
  L('س', 'سين', 'sīn', 's', true, ['Like English s', 'Som svenskt s', 'مثل s'], ['سيّارة', 'sayyāra', 'car', 'bil']),
  L('ش', 'شين', 'shīn', 'sh', true, ['Like English sh', 'Som sj-ljud / engelskt sh', 'مثل sh'], ['شاي', 'shāy', 'tea', 'te']),
  L('ص', 'صاد', 'ṣād', 'ṣ', true, ['A heavy s, with the tongue low', 'Ett tungt, mörkt s', 'سين مفخّمة'], ['صباح', 'ṣabāḥ', 'morning', 'morgon']),
  L('ض', 'ضاد', 'ḍād', 'ḍ', true, ['A heavy d', 'Ett tungt, mörkt d', 'دال مفخّمة'], ['ضوء', 'ḍawʾ', 'light', 'ljus']),
  L('ط', 'طاء', 'ṭāʾ', 'ṭ', true, ['A heavy t', 'Ett tungt, mörkt t', 'تاء مفخّمة'], ['طاولة', 'ṭāwila', 'table', 'bord']),
  L('ظ', 'ظاء', 'ẓāʾ', 'ẓ', true, ['A heavy “th” as in this', 'Ett tungt ”th” som i engelska this', 'ذال مفخّمة'], ['ظرف', 'ẓarf', 'envelope', 'kuvert']),
  L('ع', 'عين', 'ʿayn', 'ʿ', true, ['A squeeze deep in the throat. Hard at first, keep listening', 'Ett tryck djupt i halsen. Svårt i början, fortsätt lyssna', 'صوت يخرج من وسط الحلق'], ['عائلة', 'ʿāʾila', 'family', 'familj']),
  L('غ', 'غين', 'ghayn', 'gh', true, ['Like a French r, gargled', 'Som ett franskt skorrande r', 'مثل r الفرنسية'], ['غرفة', 'ghurfa', 'room', 'rum']),
  L('ف', 'فاء', 'fāʾ', 'f', true, ['Like English f', 'Som svenskt f', 'مثل f'], ['فنجان', 'finjān', 'cup', 'kopp']),
  L('ق', 'قاف', 'qāf', 'q', true, ['A deep k from the back of the throat', 'Ett djupt k långt bak i halsen', 'كاف عميقة من أقصى اللسان'], ['قهوة', 'qahwa', 'coffee', 'kaffe']),
  L('ك', 'كاف', 'kāf', 'k', true, ['Like English k', 'Som svenskt k', 'مثل k'], ['كتاب', 'kitāb', 'book', 'bok']),
  L('ل', 'لام', 'lām', 'l', true, ['Like English l', 'Som svenskt l', 'مثل l'], ['ليمون', 'laymūn', 'lemon', 'citron']),
  L('م', 'ميم', 'mīm', 'm', true, ['Like English m', 'Som svenskt m', 'مثل m'], ['ماء', 'māʾ', 'water', 'vatten']),
  L('ن', 'نون', 'nūn', 'n', true, ['Like English n', 'Som svenskt n', 'مثل n'], ['نار', 'nār', 'fire', 'eld']),
  L('ه', 'هاء', 'hāʾ', 'h', true, ['Like English h', 'Som svenskt h', 'مثل h'], ['هنا', 'hunā', 'here', 'här']),
  L('و', 'واو', 'wāw', 'w / ū', false, ['w, or a long ū', 'w, eller ett långt ū', 'واو، أو مدّ ū'], ['ورد', 'ward', 'roses', 'rosor']),
  L('ي', 'ياء', 'yāʾ', 'y / ī', true, ['y, or a long ī', 'j, eller ett långt ī', 'ياء، أو مدّ ī'], ['يوم', 'yawm', 'day', 'dag']),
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
  { sym: 'ay aw', ar: 'ـَيْ ـَوْ', en: 'Diphthongs, as in bayt “house” and yawm “day”', sv: 'Diftonger, som i bayt ”hus” och yawm ”dag”' },
  { sym: 'a', ar: 'ـة', en: 'Final a for many feminine words (ghurfa)', sv: 'Slut-a i många feminina ord (ghurfa)' },
  { sym: 'ḥ', ar: 'ح', en: 'Breathy throat h', sv: 'Väsande h från halsen' },
  { sym: 'kh', ar: 'خ', en: 'ch as in “loch”', sv: 'ch som i ”Bach”' },
  { sym: 'gh', ar: 'غ', en: 'Gargled French-style r', sv: 'Skorrande franskt r' },
  { sym: 'sh', ar: 'ش', en: 'sh as in “shop”', sv: 'sj-ljud' },
  { sym: 'j', ar: 'ج', en: 'j as in “jam”', sv: 'dj som i engelska ”jam”' },
  { sym: 'th dh', ar: 'ث ذ', en: 'th as in “think” and “this”', sv: 'th som i engelska ”think” och ”this”' },
  { sym: 'q', ar: 'ق', en: 'A deep k from the back of the throat', sv: 'Ett djupt k långt bak i halsen' },
  { sym: 'ʿ', ar: 'ع', en: 'ʿayn, a squeeze in the throat', sv: 'ʿayn, ett tryck i halsen' },
  { sym: 'ʾ', ar: 'ء', en: 'Glottal stop, the break in “uh-oh”', sv: 'Glottalt stopp, som i ”oj-oj”' },
  { sym: 'ṣ ḍ ṭ ẓ', ar: 'ص ض ط ظ', en: 'Heavy versions of s, d, t, dh', sv: 'Tunga varianter av s, d, t, dh' },
  { sym: 'double letter', ar: 'ّ', en: 'A doubled consonant is held longer (tuffāḥa)', sv: 'Dubbelkonsonant hålls längre (tuffāḥa)' },
];
