/**
 * One everyday Standard Arabic word for each position of each letter.
 * The target letter is wrapped in [ ] so it can be highlighted.
 * Note: the six non-joining letters (ا د ذ ر ز و) look the same at the start
 * as alone, and the same in the middle as at the end.
 */
export type PosKey = 'isolated' | 'initial' | 'medial' | 'final';
type Ex = [marked: string, latin: string, en: string, sv: string];

export const LETTER_EXAMPLES: Record<string, Record<PosKey, Ex>> = {
  ا: { isolated: ['د[ا]ر', 'dār', 'home', 'hem'], initial: ['[ا]سم', 'ism', 'name', 'namn'], medial: ['ن[ا]ر', 'nār', 'fire', 'eld'], final: ['عص[ا]', 'ʿaṣā', 'stick', 'käpp'] },
  ب: { isolated: ['با[ب]', 'bāb', 'door', 'dörr'], initial: ['[ب]يت', 'bayt', 'house', 'hus'], medial: ['ح[ب]يب', 'ḥabīb', 'dear', 'älskling'], final: ['كل[ب]', 'kalb', 'dog', 'hund'] },
  ت: { isolated: ['بنا[ت]', 'banāt', 'girls', 'flickor'], initial: ['[ت]فّاحة', 'tuffāḥa', 'apple', 'äpple'], medial: ['مك[ت]ب', 'maktab', 'office', 'kontor'], final: ['بي[ت]', 'bayt', 'house', 'hus'] },
  ث: { isolated: ['ميرا[ث]', 'mīrāth', 'inheritance', 'arv'], initial: ['[ث]وم', 'thūm', 'garlic', 'vitlök'], medial: ['م[ث]ل', 'mithl', 'like', 'som'], final: ['ثل[ث]', 'thulth', 'a third', 'en tredjedel'] },
  ج: { isolated: ['تا[ج]', 'tāj', 'crown', 'krona'], initial: ['[ج]بن', 'jubn', 'cheese', 'ost'], medial: ['ن[ج]مة', 'najma', 'star', 'stjärna'], final: ['ثل[ج]', 'thalj', 'snow', 'snö'] },
  ح: { isolated: ['تفّا[ح]', 'tuffāḥ', 'apples', 'äpplen'], initial: ['[ح]ليب', 'ḥalīb', 'milk', 'mjölk'], medial: ['ب[ح]ر', 'baḥr', 'sea', 'hav'], final: ['مل[ح]', 'milḥ', 'salt', 'salt'] },
  خ: { isolated: ['طبّا[خ]', 'ṭabbākh', 'cook', 'kock'], initial: ['[خ]بز', 'khubz', 'bread', 'bröd'], medial: ['م[خ]دّة', 'mikhadda', 'pillow', 'kudde'], final: ['مطب[خ]', 'maṭbakh', 'kitchen', 'kök'] },
  د: { isolated: ['ور[د]', 'ward', 'roses', 'rosor'], initial: ['[د]كّان', 'dukkān', 'small shop', 'liten affär'], medial: ['ب[د]اية', 'bidāya', 'beginning', 'början'], final: ['ي[د]', 'yad', 'hand', 'hand'] },
  ذ: { isolated: ['[ذ]رة', 'dhura', 'corn', 'majs'], initial: ['[ذ]هب', 'dhahab', 'gold', 'guld'], medial: ['ت[ذ]كرة', 'tadhkira', 'ticket', 'biljett'], final: ['لذي[ذ]', 'ladhīdh', 'tasty', 'gott'] },
  ر: { isolated: ['نا[ر]', 'nār', 'fire', 'eld'], initial: ['[ر]أس', 'raʾs', 'head', 'huvud'], medial: ['ب[ر]د', 'bard', 'cold', 'kyla'], final: ['شه[ر]', 'shahr', 'month', 'månad'] },
  ز: { isolated: ['مو[ز]', 'mawz', 'bananas', 'bananer'], initial: ['[ز]يت', 'zayt', 'oil', 'olja'], medial: ['غ[ز]ال', 'ghazāl', 'gazelle', 'gasell'], final: ['خب[ز]', 'khubz', 'bread', 'bröd'] },
  س: { isolated: ['در[س]', 'dars', 'lesson', 'lektion'], initial: ['[س]يّارة', 'sayyāra', 'car', 'bil'], medial: ['م[س]اء', 'masāʾ', 'evening', 'kväll'], final: ['شم[س]', 'shams', 'sun', 'sol'] },
  ش: { isolated: ['فرا[ش]', 'firāsh', 'bed', 'säng'], initial: ['[ش]اي', 'shāy', 'tea', 'te'], medial: ['م[ش]مش', 'mishmish', 'apricots', 'aprikoser'], final: ['مشم[ش]', 'mishmish', 'apricots', 'aprikoser'] },
  ص: { isolated: ['رصا[ص]', 'raṣāṣ', 'lead (metal)', 'bly'], initial: ['[ص]باح', 'ṣabāḥ', 'morning', 'morgon'], medial: ['ب[ص]ل', 'baṣal', 'onions', 'lök'], final: ['قمي[ص]', 'qamīṣ', 'shirt', 'skjorta'] },
  ض: { isolated: ['أر[ض]', 'arḍ', 'ground', 'mark'], initial: ['[ض]وء', 'ḍawʾ', 'light', 'ljus'], medial: ['خ[ض]ار', 'khuḍār', 'vegetables', 'grönsaker'], final: ['بي[ض]', 'bayḍ', 'eggs', 'ägg'] },
  ط: { isolated: ['خيّا[ط]', 'khayyāṭ', 'tailor', 'skräddare'], initial: ['[ط]اولة', 'ṭāwila', 'table', 'bord'], medial: ['م[ط]بخ', 'maṭbakh', 'kitchen', 'kök'], final: ['خي[ط]', 'khayṭ', 'thread', 'tråd'] },
  ظ: { isolated: ['ملحو[ظ]', 'malḥūẓ', 'noticed', 'märkt'], initial: ['[ظ]رف', 'ẓarf', 'envelope', 'kuvert'], medial: ['ن[ظّ]ارة', 'naẓẓāra', 'glasses', 'glasögon'], final: ['ح[ظّ]', 'ḥaẓẓ', 'luck', 'tur'] },
  ع: { isolated: ['شار[ع]', 'shāriʿ', 'street', 'gata'], initial: ['[ع]ائلة', 'ʿāʾila', 'family', 'familj'], medial: ['م[ع]لقة', 'milʿaqa', 'spoon', 'sked'], final: ['رب[ع]', 'rubʿ', 'a quarter', 'en fjärdedel'] },
  غ: { isolated: ['فرا[غ]', 'farāgh', 'free time', 'fritid'], initial: ['[غ]رفة', 'ghurfa', 'room', 'rum'], medial: ['ش[غ]ل', 'shughl', 'work', 'jobb'], final: ['مبل[غ]', 'mablagh', 'amount', 'summa'] },
  ف: { isolated: ['خرو[ف]', 'kharūf', 'sheep', 'får'], initial: ['[ف]نجان', 'finjān', 'cup', 'kopp'], medial: ['ت[فّ]احة', 'tuffāḥa', 'apple', 'äpple'], final: ['صي[ف]', 'ṣayf', 'summer', 'sommar'] },
  ق: { isolated: ['سو[ق]', 'sūq', 'market', 'marknad'], initial: ['[ق]هوة', 'qahwa', 'coffee', 'kaffe'], medial: ['ب[ق]رة', 'baqara', 'cow', 'ko'], final: ['صدي[ق]', 'ṣadīq', 'friend', 'vän'] },
  ك: { isolated: ['شبّا[ك]', 'shubbāk', 'window', 'fönster'], initial: ['[ك]تاب', 'kitāb', 'book', 'bok'], medial: ['س[كّ]ين', 'sikkīn', 'knife', 'kniv'], final: ['سم[ك]', 'samak', 'fish', 'fisk'] },
  ل: { isolated: ['برتقا[ل]', 'burtuqāl', 'oranges', 'apelsiner'], initial: ['[ل]يمون', 'laymūn', 'lemon', 'citron'], medial: ['ح[ل]يب', 'ḥalīb', 'milk', 'mjölk'], final: ['طف[ل]', 'ṭifl', 'child', 'barn'] },
  م: { isolated: ['يو[م]', 'yawm', 'day', 'dag'], initial: ['[م]اء', 'māʾ', 'water', 'vatten'], medial: ['ش[م]س', 'shams', 'sun', 'sol'], final: ['قل[م]', 'qalam', 'pen', 'penna'] },
  ن: { isolated: ['دكّا[ن]', 'dukkān', 'small shop', 'liten affär'], initial: ['[ن]ار', 'nār', 'fire', 'eld'], medial: ['ب[ن]ت', 'bint', 'girl', 'flicka'], final: ['عي[ن]', 'ʿayn', 'eye', 'öga'] },
  ه: { isolated: ['انتبا[ه]', 'intibāh', 'attention', 'uppmärksamhet'], initial: ['[ه]نا', 'hunā', 'here', 'här'], medial: ['ق[ه]وة', 'qahwa', 'coffee', 'kaffe'], final: ['وج[ه]', 'wajh', 'face', 'ansikte'] },
  و: { isolated: ['د[و]اء', 'dawāʾ', 'medicine', 'medicin'], initial: ['[و]رد', 'ward', 'roses', 'rosor'], medial: ['ي[و]م', 'yawm', 'day', 'dag'], final: ['حل[و]', 'ḥulw', 'sweet, nice', 'söt, fin'] },
  ي: { isolated: ['شا[ي]', 'shāy', 'tea', 'te'], initial: ['[ي]وم', 'yawm', 'day', 'dag'], medial: ['ب[ي]ت', 'bayt', 'house', 'hus'], final: ['كرس[ي]', 'kursī', 'chair', 'stol'] },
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

/** Audio id of an example word, from its Latin spelling: "ḥalīb" -> "ex-halib". */
export function exampleAudioId(latin: string) {
  return 'ex-' + latin.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase();
}

/** Every example word once, for audio. */
export function letterExampleItems() {
  const seen = new Map<string, { id: string; ar: string; latin: string; en: string }>();
  for (const byPos of Object.values(LETTER_EXAMPLES))
    for (const [marked, latin, en] of Object.values(byPos)) {
      const id = exampleAudioId(latin);
      if (!seen.has(id)) seen.set(id, { id, ar: plain(marked), latin, en });
    }
  return [...seen.values()];
}
