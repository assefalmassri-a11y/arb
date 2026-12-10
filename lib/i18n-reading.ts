import type { Locale } from './i18n';

/**
 * Interface text for the "Learn to read" path (/<lang>/read/).
 * The steps' own content is in lib/reading.ts.
 */
type ReadDict = {
  reading: string;
  readingIntro: string;
  step: string;
  firstLetters: string;
  firstLettersBody: string;
  seeLetters: string;
  writeLetters: string;
  howToRead: string;
  readAndListen: string;
  readAndListenHint: string;
  syllables: string;
  sayIt: string;
  withMarks: string;
  marksOn: string;
  marksOff: string;
  alwaysMarks: string;
  howRead: string;
  nextStep: string;
  allSteps: string;
  finished: string;
  finishedBody: string;
};

const en: ReadDict = {
  reading: 'Learn to read',
  readingIntro: 'Step by step, from a letter with a vowel mark to whole sentences. Listen to each example, read it aloud, then do a short check.',
  step: 'Step',
  firstLetters: 'Before you start: the letters',
  firstLettersBody: 'Know the 28 letters and their shapes. Writing them helps you remember them.',
  seeLetters: 'The alphabet',
  writeLetters: 'Write the letters',
  howToRead: 'How to read it',
  readAndListen: 'Read and listen',
  readAndListenHint: 'Read each line first, then press 🔊 to check. Press 🎤 to say a word or sentence yourself and hear if it was right. The explanation beside it says why it is read that way.',
  syllables: 'Syllables',
  sayIt: 'Say it and check my pronunciation',
  withMarks: 'With vowel marks',
  marksOn: 'Vowel marks shown (advanced). Tap to hide them',
  marksOff: 'Vowel marks hidden (beginner). Tap to show them',
  alwaysMarks: 'This section always shows the vowel marks, because it teaches them. Elsewhere you can turn them on or off with the حركات button at the top.',
  howRead: 'How is this read?',
  nextStep: 'Next step',
  allSteps: 'All steps',
  finished: 'You can read Arabic!',
  finishedBody: 'Keep going with the short stories: every word has audio and a translation.',
};

const sv: ReadDict = {
  reading: 'Lär dig läsa',
  readingIntro: 'Steg för steg, från en bokstav med vokaltecken till hela meningar. Lyssna på varje exempel, läs det högt och gör sedan en kort kontroll.',
  step: 'Steg',
  firstLetters: 'Innan du börjar: bokstäverna',
  firstLettersBody: 'Kunna de 28 bokstäverna och deras former. Att skriva dem hjälper dig att minnas dem.',
  seeLetters: 'Alfabetet',
  writeLetters: 'Skriv bokstäverna',
  howToRead: 'Så läser du',
  readAndListen: 'Läs och lyssna',
  readAndListenHint: 'Läs varje rad först och tryck sedan på 🔊 för att kontrollera. Tryck på 🎤 för att själv säga ett ord eller en mening och få veta om det blev rätt. Förklaringen bredvid säger varför det läses så.',
  syllables: 'Stavelser',
  sayIt: 'Säg det och kontrollera mitt uttal',
  withMarks: 'Med vokaltecken',
  marksOn: 'Vokaltecken visas (avancerad). Tryck för att dölja dem',
  marksOff: 'Vokaltecken dolda (nybörjare). Tryck för att visa dem',
  alwaysMarks: 'Den här delen visar alltid vokaltecknen, eftersom den lär ut dem. På andra ställen kan du slå på eller av dem med knappen حركات högst upp.',
  howRead: 'Hur läses det här?',
  nextStep: 'Nästa steg',
  allSteps: 'Alla steg',
  finished: 'Du kan läsa arabiska!',
  finishedBody: 'Fortsätt med de korta berättelserna: varje ord har ljud och översättning.',
};

const ar: ReadDict = {
  reading: 'تعلّم القراءة',
  readingIntro: 'خطوة خطوة، من الحرف مع حركته إلى الجمل الكاملة. استمع إلى كل مثال واقرأه بصوت عالٍ، ثم أجب عن تمرين قصير.',
  step: 'الخطوة',
  firstLetters: 'قبل أن تبدأ: الحروف',
  firstLettersBody: 'تعرّف على الحروف الثمانية والعشرين وأشكالها. الكتابة تساعدك على تذكّرها.',
  seeLetters: 'الحروف',
  writeLetters: 'اكتب الحروف',
  howToRead: 'كيف تقرأ',
  readAndListen: 'اقرأ واستمع',
  readAndListenHint: 'اقرأ كل سطر أولاً، ثم اضغط 🔊 لتتأكّد. اضغط 🎤 لتقول الكلمة أو الجملة بنفسك وتعرف إن كان نطقك صحيحاً. الشرح بجانبه يقول لماذا يُقرأ هكذا.',
  syllables: 'المقاطع',
  sayIt: 'قلها وتحقّق من نطقي',
  withMarks: 'مع الحركات',
  marksOn: 'التشكيل ظاهر (متقدّم). اضغط لإخفائه',
  marksOff: 'التشكيل مخفي (مبتدئ). اضغط لإظهاره',
  alwaysMarks: 'هذا القسم يُظهر التشكيل دائماً لأنّه يعلّمه. في باقي الموقع يمكنك إظهاره أو إخفاؤه بزر «حركات» في الأعلى.',
  howRead: 'كيف يُقرأ هذا؟',
  nextStep: 'الخطوة التالية',
  allSteps: 'كل الخطوات',
  finished: 'صرت تقرأ العربية!',
  finishedBody: 'تابع مع القصص القصيرة: لكل كلمة صوت وترجمة.',
};

const de: ReadDict = {
  reading: 'Lesen lernen',
  readingIntro: 'Schritt für Schritt, vom Buchstaben mit Vokalzeichen bis zu ganzen Sätzen. Hör dir jedes Beispiel an, lies es laut und mach dann eine kurze Übung.',
  step: 'Schritt',
  firstLetters: 'Bevor du anfängst: die Buchstaben',
  firstLettersBody: 'Kenne die 28 Buchstaben und ihre Formen. Sie zu schreiben hilft dir, sie dir zu merken.',
  seeLetters: 'Das Alphabet',
  writeLetters: 'Buchstaben schreiben',
  howToRead: 'So liest du es',
  readAndListen: 'Lesen und hören',
  readAndListenHint: 'Lies jede Zeile zuerst und drück dann 🔊, um es zu prüfen. Drück 🎤, um ein Wort oder einen Satz selbst zu sagen und zu hören, ob es richtig war. Die Erklärung daneben sagt, warum es so gelesen wird.',
  syllables: 'Silben',
  sayIt: 'Sag es und prüfe meine Aussprache',
  withMarks: 'Mit Vokalzeichen',
  marksOn: 'Vokalzeichen sichtbar (Fortgeschrittene). Tippen zum Ausblenden',
  marksOff: 'Vokalzeichen ausgeblendet (Anfänger). Tippen zum Einblenden',
  alwaysMarks: 'Dieser Bereich zeigt die Vokalzeichen immer, weil er sie lehrt. Sonst kannst du sie oben mit der Taste حركات ein- und ausschalten.',
  howRead: 'Wie liest man das?',
  nextStep: 'Nächster Schritt',
  allSteps: 'Alle Schritte',
  finished: 'Du kannst Arabisch lesen!',
  finishedBody: 'Mach weiter mit den kurzen Geschichten: Jedes Wort hat Audio und eine Übersetzung.',
};

const fr: ReadDict = {
  reading: 'Apprendre à lire',
  readingIntro: 'Pas à pas, d’une lettre avec sa voyelle jusqu’aux phrases entières. Écoute chaque exemple, lis-le à voix haute, puis fais un court exercice.',
  step: 'Étape',
  firstLetters: 'Avant de commencer : les lettres',
  firstLettersBody: 'Connais les 28 lettres et leurs formes. Les écrire t’aide à t’en souvenir.',
  seeLetters: 'L’alphabet',
  writeLetters: 'Écrire les lettres',
  howToRead: 'Comment le lire',
  readAndListen: 'Lis et écoute',
  readAndListenHint: 'Lis d’abord chaque ligne, puis appuie sur 🔊 pour vérifier. Appuie sur 🎤 pour dire toi-même un mot ou une phrase et savoir si c’était juste. L’explication à côté dit pourquoi on le lit ainsi.',
  syllables: 'Syllabes',
  sayIt: 'Dis-le et vérifie ma prononciation',
  withMarks: 'Avec les voyelles',
  marksOn: 'Voyelles affichées (avancé). Touche pour les masquer',
  marksOff: 'Voyelles masquées (débutant). Touche pour les afficher',
  alwaysMarks: 'Cette partie montre toujours les voyelles, car elle les enseigne. Ailleurs, tu peux les afficher ou les masquer avec le bouton حركات en haut.',
  howRead: 'Comment ça se lit ?',
  nextStep: 'Étape suivante',
  allSteps: 'Toutes les étapes',
  finished: 'Tu sais lire l’arabe !',
  finishedBody: 'Continue avec les histoires courtes : chaque mot a son audio et sa traduction.',
};

const ru: ReadDict = {
  reading: 'Учимся читать',
  readingIntro: 'Шаг за шагом: от буквы с огласовкой до целых предложений. Послушайте каждый пример, прочитайте его вслух, затем выполните короткое упражнение.',
  step: 'Шаг',
  firstLetters: 'Перед началом: буквы',
  firstLettersBody: 'Знайте 28 букв и их формы. Если писать их, они лучше запоминаются.',
  seeLetters: 'Алфавит',
  writeLetters: 'Писать буквы',
  howToRead: 'Как это читать',
  readAndListen: 'Читайте и слушайте',
  readAndListenHint: 'Сначала прочитайте строку, потом нажмите 🔊, чтобы проверить. Нажмите 🎤, чтобы сказать слово или предложение самому и узнать, правильно ли получилось. Пояснение рядом объясняет, почему это читается так.',
  syllables: 'Слоги',
  sayIt: 'Сказать и проверить произношение',
  withMarks: 'С огласовками',
  marksOn: 'Огласовки показаны (продвинутый). Нажмите, чтобы скрыть',
  marksOff: 'Огласовки скрыты (начинающий). Нажмите, чтобы показать',
  alwaysMarks: 'В этом разделе огласовки видны всегда, потому что он их учит. В остальных разделах их можно включить или выключить кнопкой حركات вверху.',
  howRead: 'Как это читается?',
  nextStep: 'Следующий шаг',
  allSteps: 'Все шаги',
  finished: 'Вы умеете читать по-арабски!',
  finishedBody: 'Продолжайте с короткими рассказами: у каждого слова есть аудио и перевод.',
};

const uk: ReadDict = {
  reading: 'Вчимося читати',
  readingIntro: 'Крок за кроком: від літери з огласовкою до цілих речень. Послухайте кожен приклад, прочитайте його вголос, потім виконайте коротку вправу.',
  step: 'Крок',
  firstLetters: 'Перед початком: літери',
  firstLettersBody: 'Знайте 28 літер та їхні форми. Якщо писати їх, вони краще запамʼятовуються.',
  seeLetters: 'Абетка',
  writeLetters: 'Писати літери',
  howToRead: 'Як це читати',
  readAndListen: 'Читайте й слухайте',
  readAndListenHint: 'Спершу прочитайте рядок, потім натисніть 🔊, щоб перевірити. Натисніть 🎤, щоб сказати слово чи речення самому й дізнатися, чи правильно вийшло. Пояснення поруч каже, чому це читається так.',
  syllables: 'Склади',
  sayIt: 'Сказати й перевірити вимову',
  withMarks: 'З огласовками',
  marksOn: 'Огласовки показано (просунутий). Натисніть, щоб сховати',
  marksOff: 'Огласовки сховано (початківець). Натисніть, щоб показати',
  alwaysMarks: 'У цьому розділі огласовки видно завжди, бо він їх навчає. В інших розділах їх можна ввімкнути чи вимкнути кнопкою حركات угорі.',
  howRead: 'Як це читається?',
  nextStep: 'Наступний крок',
  allSteps: 'Усі кроки',
  finished: 'Ви вмієте читати арабською!',
  finishedBody: 'Продовжуйте з короткими оповіданнями: кожне слово має аудіо й переклад.',
};

const DICTS: Record<Locale, ReadDict> = { en, sv, ar, de, fr, ru, uk };

export function tr(locale: Locale): ReadDict {
  return DICTS[locale];
}
