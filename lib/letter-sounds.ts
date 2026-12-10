/**
 * The sound of each letter on its own (not its name): with the three short
 * vowels and with sukūn, e.g. بَ بِ بُ أَبْ = ba bi bu ab.
 * Audio ids: snd-<key>-<a|i|u|0>, e.g. snd-b-a.mp3.
 * Alif carries a hamza for the vowels; its fourth form shows it as the long ā in بَا.
 * و and ي with sukūn give the diphthongs aw and ay.
 *
 * `spoken` is what the voice is given: a lone بَ is read as the letter's name
 * ("bāʾ") by text-to-speech, so the syllables are spoken as بَا بِي بُو.
 */
import { ALPHABET, type Letter } from './alphabet';

export type Vowel = 'a' | 'i' | 'u' | '0';
export const VOWELS: Vowel[] = ['a', 'i', 'u', '0'];

const FATHA = 'َ';
const KASRA = 'ِ';
const DAMMA = 'ُ';
const SUKUN = 'ْ';

/** ASCII key and Latin consonant per letter, in ALPHABET order. */
const KEYS: Record<string, [key: string, latin: string]> = {
  ا: ['alif', ''], ب: ['b', 'b'], ت: ['t', 't'], ث: ['th', 'th'], ج: ['j', 'j'], ح: ['hh', 'ḥ'], خ: ['kh', 'kh'],
  د: ['d', 'd'], ذ: ['dh', 'dh'], ر: ['r', 'r'], ز: ['z', 'z'], س: ['s', 's'], ش: ['sh', 'sh'], ص: ['ss', 'ṣ'],
  ض: ['dd', 'ḍ'], ط: ['tt', 'ṭ'], ظ: ['zz', 'ẓ'], ع: ['ayn', 'ʿ'], غ: ['gh', 'gh'], ف: ['f', 'f'], ق: ['q', 'q'],
  ك: ['k', 'k'], ل: ['l', 'l'], م: ['m', 'm'], ن: ['n', 'n'], ه: ['h', 'h'], و: ['w', 'w'], ي: ['y', 'y'],
};

export type LetterSound = { id: string; vowel: Vowel; ar: string; latin: string; spoken: string };

const LONG: Record<Exclude<Vowel, '0'>, string> = { a: 'ا', i: 'ي', u: 'و' };

export function letterSoundId(char: string, vowel: Vowel) {
  return `snd-${KEYS[char][0]}-${vowel}`;
}

/** The four sounds of a letter: with fatḥa, kasra, ḍamma and sukūn. */
export function letterSounds(l: Letter): LetterSound[] {
  const [, c] = KEYS[l.char];
  const s = (vowel: Vowel, ar: string, latin: string, spoken = vowel === '0' ? ar : ar + LONG[vowel]) => ({
    id: letterSoundId(l.char, vowel),
    vowel,
    ar,
    latin,
    spoken,
  });
  if (l.char === 'ا')
    return [s('a', 'أ' + FATHA, 'a', 'آ'), s('i', 'إ' + KASRA, 'i'), s('u', 'أ' + DAMMA, 'u'), s('0', 'ب' + FATHA + 'ا', 'bā')];
  // هِي and هُو would be read as the words hiya and huwa, so the long vowel gets a sukūn.
  const end = l.char === 'ه' ? SUKUN : '';
  return [
    s('a', l.char + FATHA, c + 'a'),
    s('i', l.char + KASRA, c + 'i', l.char + KASRA + 'ي' + end),
    s('u', l.char + DAMMA, c + 'u', l.char + DAMMA + 'و' + end),
    s('0', 'أ' + FATHA + l.char + SUKUN, 'a' + c),
  ];
}

/** Every letter sound, for audio generation and the recording page (the text to say). */
export function letterSoundItems() {
  return ALPHABET.flatMap((l) => letterSounds(l).map((x) => ({ id: x.id, ar: x.spoken, latin: x.latin, en: `${l.nameLatin} + ${x.vowel}` })));
}
