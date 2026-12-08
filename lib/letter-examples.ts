/**
 * One everyday Syrian word for each position of each letter.
 * The target letter is wrapped in [ ] so it can be highlighted.
 * Note: the six non-joining letters (ا د ذ ر ز و) look the same at the start
 * as alone, and the same in the middle as at the end.
 */
export type PosKey = 'isolated' | 'initial' | 'medial' | 'final';
type Ex = [marked: string, latin: string, en: string, sv: string];

export const LETTER_EXAMPLES: Record<string, Record<PosKey, Ex>> = {
  ا: { isolated: ['د[ا]ر', 'dār', 'home', 'hem'], initial: ['[ا]سم', 'ism', 'name', 'namn'], medial: ['ك[ا]سة', 'kāse', 'glass', 'glas'], final: ['مام[ا]', 'māma', 'mum', 'mamma'] },
  ب: { isolated: ['با[ب]', 'bāb', 'door', 'dörr'], initial: ['[ب]يت', 'bēt', 'house', 'hus'], medial: ['ح[ب]يب', 'ḥabīb', 'dear', 'älskling'], final: ['كل[ب]', 'kalb', 'dog', 'hund'] },
  ت: { isolated: ['بنا[ت]', 'banāt', 'girls', 'flickor'], initial: ['[ت]فاحة', 'tuffāḥa', 'apple', 'äpple'], medial: ['مك[ت]ب', 'maktab', 'office', 'kontor'], final: ['بي[ت]', 'bēt', 'house', 'hus'] },
  ث: { isolated: ['ميرا[ث]', 'mīrās', 'inheritance', 'arv'], initial: ['[ث]وم', 'tōm', 'garlic', 'vitlök'], medial: ['م[ث]ل', 'mitl', 'like', 'som'], final: ['ثل[ث]', 'tult', 'a third', 'en tredjedel'] },
  ج: { isolated: ['تا[ج]', 'tāj', 'crown', 'krona'], initial: ['[ج]بنة', 'jebne', 'cheese', 'ost'], medial: ['ن[ج]مة', 'nejme', 'star', 'stjärna'], final: ['ثل[ج]', 'telj', 'snow', 'snö'] },
  ح: { isolated: ['تفا[ح]', 'tuffāḥ', 'apples', 'äpplen'], initial: ['[ح]ليب', 'ḥalīb', 'milk', 'mjölk'], medial: ['ب[ح]ر', 'baḥr', 'sea', 'hav'], final: ['مل[ح]', 'meleḥ', 'salt', 'salt'] },
  خ: { isolated: ['طبّا[خ]', 'ṭabbākh', 'cook', 'kock'], initial: ['[خ]بز', 'khebez', 'bread', 'bröd'], medial: ['م[خ]دّة', 'mkhadde', 'pillow', 'kudde'], final: ['مطب[خ]', 'maṭbakh', 'kitchen', 'kök'] },
  د: { isolated: ['ور[د]', 'ward', 'roses', 'rosor'], initial: ['[د]كّان', 'dukkān', 'small shop', 'liten affär'], medial: ['ب[د]ري', 'badri', 'early', 'tidigt'], final: ['إي[د]', 'īd', 'hand', 'hand'] },
  ذ: { isolated: ['[ذ]رة', 'dura', 'corn', 'majs'], initial: ['[ذ]هب', 'dahab', 'gold', 'guld'], medial: ['ت[ذ]كرة', 'tazkara', 'ticket', 'biljett'], final: ['لزي[ذ]', 'lazīz', 'tasty', 'gott'] },
  ر: { isolated: ['نا[ر]', 'nār', 'fire', 'eld'], initial: ['[ر]اس', 'rās', 'head', 'huvud'], medial: ['ب[ر]د', 'bard', 'cold', 'kyla'], final: ['شه[ر]', 'shahr', 'month', 'månad'] },
  ز: { isolated: ['مو[ز]', 'mōz', 'bananas', 'bananer'], initial: ['[ز]يت', 'zēt', 'oil', 'olja'], medial: ['غ[ز]ال', 'ghazāl', 'gazelle', 'gasell'], final: ['خب[ز]', 'khebez', 'bread', 'bröd'] },
  س: { isolated: ['در[س]', 'ders', 'lesson', 'lektion'], initial: ['[س]يارة', 'sayyāra', 'car', 'bil'], medial: ['م[س]ا', 'masa', 'evening', 'kväll'], final: ['شم[س]', 'shams', 'sun', 'sol'] },
  ش: { isolated: ['فرا[ش]', 'farāsh', 'bed', 'säng'], initial: ['[ش]اي', 'shāy', 'tea', 'te'], medial: ['م[ش]مش', 'meshmosh', 'apricots', 'aprikoser'], final: ['مشم[ش]', 'meshmosh', 'apricots', 'aprikoser'] },
  ص: { isolated: ['با[ص]', 'bāṣ', 'bus', 'buss'], initial: ['[ص]باح', 'ṣabāḥ', 'morning', 'morgon'], medial: ['ب[ص]ل', 'baṣal', 'onions', 'lök'], final: ['قمي[ص]', 'ʾamīṣ', 'shirt', 'skjorta'] },
  ض: { isolated: ['أر[ض]', 'ʾarḍ', 'ground', 'mark'], initial: ['[ض]و', 'ḍaw', 'light', 'ljus'], medial: ['خ[ض]رة', 'khuḍra', 'vegetables', 'grönsaker'], final: ['بي[ض]', 'bēḍ', 'eggs', 'ägg'] },
  ط: { isolated: ['خيّا[ط]', 'khayyāṭ', 'tailor', 'skräddare'], initial: ['[ط]اولة', 'ṭāwle', 'table', 'bord'], medial: ['م[ط]بخ', 'maṭbakh', 'kitchen', 'kök'], final: ['خي[ط]', 'khēṭ', 'thread', 'tråd'] },
  ظ: { isolated: ['ملحو[ظ]', 'malḥūẓ', 'noticed', 'märkt'], initial: ['[ظ]رف', 'ẓarf', 'envelope', 'kuvert'], medial: ['ن[ظّ]ارات', 'naẓẓārāt', 'glasses', 'glasögon'], final: ['ح[ظّ]', 'ḥaẓẓ', 'luck', 'tur'] },
  ع: { isolated: ['شار[ع]', 'shāreʿ', 'street', 'gata'], initial: ['[ع]يلة', 'ʿēle', 'family', 'familj'], medial: ['م[ع]لقة', 'maʿlaʾa', 'spoon', 'sked'], final: ['رب[ع]', 'rubʿ', 'a quarter', 'en fjärdedel'] },
  غ: { isolated: ['فرا[غ]', 'farāgh', 'free time', 'fritid'], initial: ['[غ]رفة', 'ghurfe', 'room', 'rum'], medial: ['ش[غ]ل', 'shughl', 'work', 'jobb'], final: ['مبل[غ]', 'mablagh', 'amount', 'summa'] },
  ف: { isolated: ['خرو[ف]', 'kharūf', 'sheep', 'får'], initial: ['[ف]نجان', 'fenjān', 'cup', 'kopp'], medial: ['ت[ف]احة', 'tuffāḥa', 'apple', 'äpple'], final: ['صي[ف]', 'ṣēf', 'summer', 'sommar'] },
  ق: { isolated: ['سو[ق]', 'sūʾ', 'market', 'marknad'], initial: ['[ق]هوة', 'ʾahwe', 'coffee', 'kaffe'], medial: ['ب[ق]رة', 'baʾara', 'cow', 'ko'], final: ['صدي[ق]', 'ṣadīʾ', 'friend', 'vän'] },
  ك: { isolated: ['شبّا[ك]', 'shubbāk', 'window', 'fönster'], initial: ['[ك]تاب', 'ktāb', 'book', 'bok'], medial: ['س[كّ]ين', 'sekkīn', 'knife', 'kniv'], final: ['سم[ك]', 'samak', 'fish', 'fisk'] },
  ل: { isolated: ['برتقا[ل]', 'burdʾān', 'oranges', 'apelsiner'], initial: ['[ل]يمون', 'lēmūn', 'lemon', 'citron'], medial: ['ح[ل]يب', 'ḥalīb', 'milk', 'mjölk'], final: ['طف[ل]', 'ṭefl', 'child', 'barn'] },
  م: { isolated: ['يو[م]', 'yōm', 'day', 'dag'], initial: ['[م]ي', 'mayy', 'water', 'vatten'], medial: ['ش[م]س', 'shams', 'sun', 'sol'], final: ['قل[م]', 'ʾalam', 'pen', 'penna'] },
  ن: { isolated: ['دكّا[ن]', 'dukkān', 'small shop', 'liten affär'], initial: ['[ن]ار', 'nār', 'fire', 'eld'], medial: ['ب[ن]ت', 'bent', 'girl', 'flicka'], final: ['عي[ن]', 'ʿēn', 'eye', 'öga'] },
  ه: { isolated: ['انتبا[ه]', 'ntibāh', 'attention', 'uppmärksamhet'], initial: ['[ه]ون', 'hōn', 'here', 'här'], medial: ['ق[ه]وة', 'ʾahwe', 'coffee', 'kaffe'], final: ['وج[ه]', 'wejh', 'face', 'ansikte'] },
  و: { isolated: ['د[و]ا', 'dawa', 'medicine', 'medicin'], initial: ['[و]رد', 'ward', 'roses', 'rosor'], medial: ['ي[و]م', 'yōm', 'day', 'dag'], final: ['حل[و]', 'ḥelu', 'sweet, nice', 'söt, fin'] },
  ي: { isolated: ['شا[ي]', 'shāy', 'tea', 'te'], initial: ['[ي]وم', 'yōm', 'day', 'dag'], medial: ['ب[ي]ت', 'bēt', 'house', 'hus'], final: ['كرس[ي]', 'kursi', 'chair', 'stol'] },
};

/** Splits "ب[ي]ت" into ["ب", "ي", "ت"] for highlighting. */
export function splitMarked(s: string): [string, string, string] {
  const a = s.indexOf('[');
  const b = s.indexOf(']');
  return [s.slice(0, a), s.slice(a + 1, b), s.slice(b + 1)];
}

export function plain(s: string) {
  return s.replace(/[[\]]/g, '');
}
