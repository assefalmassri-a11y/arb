import deTr from './translations/de.json';
import frTr from './translations/fr.json';
import ruTr from './translations/ru.json';
import ukTr from './translations/uk.json';
import { de, fr, ru, uk } from './i18n-extra';

export const LOCALES = ['en', 'sv', 'ar', 'de', 'fr', 'ru', 'uk'] as const;
export type Locale = (typeof LOCALES)[number];
/** Language of the translation shown under Arabic (Arabic-UI learners get English). */
export type GlossLocale = Exclude<Locale, 'ar'>;

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  sv: 'Svenska',
  ar: 'العربية',
  de: 'Deutsch',
  fr: 'Français',
  ru: 'Русский',
  uk: 'Українська',
};

/** Lesson content is written in en/sv (and sometimes ar); other languages are keyed by the English text. */
const CONTENT: Partial<Record<Locale, Record<string, string>>> = { de: deTr, fr: frTr, ru: ruTr, uk: ukTr };

type Texts = { en: string; sv?: string; ar?: string };

/** A content string in the given language, falling back to English. */
export function tx(o: Texts, locale: Locale): string {
  if (locale === 'en' || locale === 'sv' || locale === 'ar') return o[locale] ?? o.en;
  return CONTENT[locale]?.[o.en] ?? o.en;
}

export function isLocale(x: string): x is Locale {
  return (LOCALES as readonly string[]).includes(x);
}

export function dir(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

/** Which translation to show under an Arabic word. Arabic-UI learners get English. */
export function glossLocale(locale: Locale): GlossLocale {
  return locale === 'ar' ? 'en' : locale;
}

const en = {
  appName: 'Arabic With Me',
  tagline: 'Learn spoken Syrian Arabic from zero.',
  heroBody:
    'Short lessons in the Arabic people actually speak in Damascus and across Syria. Start with useful phrases from day one, then learn to read the letters step by step.',
  start: 'Start learning',
  continue: 'Continue',
  letters: 'Alphabet',
  learn: 'Lessons',
  review: 'Review',
  home: 'Home',
  feature1Title: 'Spoken first',
  feature1Body: 'Everyday Syrian phrases before grammar tables. Standard Arabic is kept separate and clearly labelled.',
  feature2Title: 'Five-minute lessons',
  feature2Body: 'One goal per lesson, with a word, an example, practice and a quick check.',
  feature3Title: 'Remembers what you miss',
  feature3Body: 'Words you get wrong come back in review until they stick. Retry any lesson without penalty.',
  feature4Title: 'Works like an app',
  feature4Body: 'Install it on your phone from the browser. Your progress stays on this device.',
  installHint: 'Tip: use “Add to Home Screen” in your browser menu to install the app.',
  pathTitle: 'Your path',
  pathIntro: 'Level 0, first steps. Lessons unlock in order.',
  lesson: 'Lesson',
  minutes: 'min',
  done: 'Done',
  locked: 'Locked',
  best: 'Best',
  learnWord: 'New word',
  next: 'Next',
  check: 'Check',
  correct: 'Correct!',
  wrong: 'Not quite. The answer is:',
  whatMeans: 'What does this mean?',
  howSay: 'How do you say this?',
  matchPairs: 'Match the pairs',
  whichLetter: 'Which letter makes this sound?',
  dialogue: 'Short conversation',
  lessonDone: 'Lesson complete',
  score: 'Score',
  backToPath: 'Back to lessons',
  retry: 'Try again',
  showLatin: 'Show Latin spelling',
  showGloss: 'Show translation',
  audioSoon: 'Audio coming soon (recorded by a native Syrian speaker)',
  lettersTitle: 'The Arabic alphabet',
  lettersIntro:
    'Arabic is written right to left. Most letters join to the next one and change shape depending on where they sit in a word.',
  isolated: 'Alone',
  initial: 'Start',
  medial: 'Middle',
  final: 'End',
  nonJoining: 'Does not join to the next letter',
  example: 'Example',
  latinGuideTitle: 'How to read the Latin spelling',
  reviewTitle: 'Review',
  reviewEmpty: 'Nothing to review right now. Finish a lesson and words will appear here.',
  reviewDue: 'words due',
  reviewAllDone: 'All caught up! Come back later.',
  progressNote: 'Progress is saved on this device.',
  resetProgress: 'Reset progress',
  resetConfirm: 'Delete all progress on this device?',
  syrian: 'Syrian',
  msaNote: 'Standard Arabic',
  footer: 'Prototype. Content needs review by a native Syrian teacher before publishing.',
  language: 'Language',
  remaining: 'left',
  account: 'Account',
  signIn: 'Sign in to save progress',
  emailLabel: 'Email',
  sendLink: 'Send sign-in link',
  linkSent: 'Check your email for a sign-in link.',
  signedInAs: 'Signed in as',
  signOut: 'Sign out',
  syncOk: 'Progress synced across your devices.',
  syncError: 'Could not sync right now. Your progress is still saved on this device.',
  deleteAccount: 'Delete account',
  deleteConfirm: 'Delete your account and all saved progress? This cannot be undone.',
  deleteFailed: 'Could not delete the account. Please try again.',
  theme: 'Light or dark mode',
};

export type Dict = typeof en;

const sv: Dict = {
  appName: 'Arabiska med mig',
  tagline: 'Lär dig talad syrisk arabiska från noll.',
  heroBody:
    'Korta lektioner i den arabiska som faktiskt talas i Damaskus och i hela Syrien. Börja med användbara fraser från första dagen och lär dig sedan läsa bokstäverna steg för steg.',
  start: 'Börja lära dig',
  continue: 'Fortsätt',
  letters: 'Alfabetet',
  learn: 'Lektioner',
  review: 'Repetition',
  home: 'Hem',
  feature1Title: 'Talspråk först',
  feature1Body: 'Vardagliga syriska fraser före grammatiktabeller. Standardarabiska hålls separat och tydligt märkt.',
  feature2Title: 'Femminuterslektioner',
  feature2Body: 'Ett mål per lektion, med ord, exempel, övning och en snabb kontroll.',
  feature3Title: 'Kommer ihåg det du missar',
  feature3Body: 'Ord du svarar fel på kommer tillbaka i repetitionen tills de sitter. Gör om lektioner utan straff.',
  feature4Title: 'Fungerar som en app',
  feature4Body: 'Installera från webbläsaren på mobilen. Dina framsteg sparas på den här enheten.',
  installHint: 'Tips: välj ”Lägg till på hemskärmen” i webbläsarens meny för att installera appen.',
  pathTitle: 'Din väg',
  pathIntro: 'Nivå 0, första stegen. Lektionerna låses upp i tur och ordning.',
  lesson: 'Lektion',
  minutes: 'min',
  done: 'Klar',
  locked: 'Låst',
  best: 'Bästa',
  learnWord: 'Nytt ord',
  next: 'Nästa',
  check: 'Kontrollera',
  correct: 'Rätt!',
  wrong: 'Inte riktigt. Svaret är:',
  whatMeans: 'Vad betyder detta?',
  howSay: 'Hur säger man detta?',
  matchPairs: 'Para ihop',
  whichLetter: 'Vilken bokstav har det här ljudet?',
  dialogue: 'Kort samtal',
  lessonDone: 'Lektionen klar',
  score: 'Resultat',
  backToPath: 'Tillbaka till lektionerna',
  retry: 'Försök igen',
  showLatin: 'Visa latinsk stavning',
  showGloss: 'Visa översättning',
  audioSoon: 'Ljud kommer snart (inspelat av en syrisk modersmålstalare)',
  lettersTitle: 'Det arabiska alfabetet',
  lettersIntro:
    'Arabiska skrivs från höger till vänster. De flesta bokstäver binds till nästa och byter form beroende på var de står i ordet.',
  isolated: 'Ensam',
  initial: 'Början',
  medial: 'Mitten',
  final: 'Slut',
  nonJoining: 'Binds inte till nästa bokstav',
  example: 'Exempel',
  latinGuideTitle: 'Så läser du den latinska stavningen',
  reviewTitle: 'Repetition',
  reviewEmpty: 'Inget att repetera just nu. Gör klart en lektion så dyker orden upp här.',
  reviewDue: 'ord att repetera',
  reviewAllDone: 'Allt klart! Kom tillbaka senare.',
  progressNote: 'Framstegen sparas på den här enheten.',
  resetProgress: 'Nollställ framsteg',
  resetConfirm: 'Radera alla framsteg på den här enheten?',
  syrian: 'Syriska',
  msaNote: 'Standardarabiska',
  footer: 'Prototyp. Innehållet ska granskas av en syrisk lärare innan publicering.',
  language: 'Språk',
  remaining: 'kvar',
  account: 'Konto',
  signIn: 'Logga in för att spara framsteg',
  emailLabel: 'E-post',
  sendLink: 'Skicka inloggningslänk',
  linkSent: 'Kolla din e-post efter en inloggningslänk.',
  signedInAs: 'Inloggad som',
  signOut: 'Logga ut',
  syncOk: 'Framstegen synkas mellan dina enheter.',
  syncError: 'Kunde inte synka just nu. Framstegen finns kvar på den här enheten.',
  deleteAccount: 'Radera konto',
  deleteConfirm: 'Radera ditt konto och alla sparade framsteg? Det går inte att ångra.',
  deleteFailed: 'Kunde inte radera kontot. Försök igen.',
  theme: 'Ljust eller mörkt läge',
};

const ar: Dict = {
  appName: 'عربي معي',
  tagline: 'اتعلّم الحكي السوري من الصفر.',
  heroBody:
    'دروس قصيرة بالعربي يلي بيحكوه الناس بالشام وبكل سوريا. ابدأ بعبارات مفيدة من أول يوم، وبعدين اتعلم تقرا الحروف خطوة خطوة.',
  start: 'ابدأ التعلّم',
  continue: 'تابع',
  letters: 'الحروف',
  learn: 'الدروس',
  review: 'المراجعة',
  home: 'الرئيسية',
  feature1Title: 'الحكي أولاً',
  feature1Body: 'عبارات سورية يومية قبل جداول القواعد. الفصحى مسار منفصل وواضح.',
  feature2Title: 'دروس بخمس دقايق',
  feature2Body: 'هدف واحد لكل درس: كلمة، مثال، تمرين، وتقييم سريع.',
  feature3Title: 'بيتذكر غلطاتك',
  feature3Body: 'الكلمات يلي بتغلط فيها بترجع بالمراجعة لتثبت. فيك تعيد أي درس بدون عقوبة.',
  feature4Title: 'متل التطبيق',
  feature4Body: 'نزّله على تليفونك من المتصفح. تقدمك محفوظ على هالجهاز.',
  installHint: 'نصيحة: اختار «إضافة إلى الشاشة الرئيسية» من قائمة المتصفح لتثبيت التطبيق.',
  pathTitle: 'مسارك',
  pathIntro: 'المستوى 0، أول خطوة. الدروس بتنفتح بالترتيب.',
  lesson: 'درس',
  minutes: 'دقيقة',
  done: 'خلص',
  locked: 'مسكّر',
  best: 'أفضل نتيجة',
  learnWord: 'كلمة جديدة',
  next: 'التالي',
  check: 'تحقق',
  correct: 'صح!',
  wrong: 'مو تماماً. الجواب:',
  whatMeans: 'شو معنى هالكلمة؟',
  howSay: 'كيف منقول هيك؟',
  matchPairs: 'طابق الأزواج',
  whichLetter: 'أي حرف إلو هالصوت؟',
  dialogue: 'حوار قصير',
  lessonDone: 'خلص الدرس',
  score: 'النتيجة',
  backToPath: 'رجوع للدروس',
  retry: 'عيد المحاولة',
  showLatin: 'إظهار اللفظ اللاتيني',
  showGloss: 'إظهار الترجمة',
  audioSoon: 'الصوت قريباً (بتسجيل متحدث سوري)',
  lettersTitle: 'الحروف العربية',
  lettersIntro: 'العربي بينكتب من اليمين لليسار. أغلب الحروف بتنربط بالحرف يلي بعدها وبيتغير شكلها حسب مكانها بالكلمة.',
  isolated: 'منفرد',
  initial: 'أول',
  medial: 'نص',
  final: 'آخر',
  nonJoining: 'ما بينربط بالحرف يلي بعده',
  example: 'مثال',
  latinGuideTitle: 'كيف تقرا اللفظ اللاتيني',
  reviewTitle: 'المراجعة',
  reviewEmpty: 'ما في شي للمراجعة هلق. خلّص درس وبتطلع الكلمات هون.',
  reviewDue: 'كلمة للمراجعة',
  reviewAllDone: 'خلصت كل شي! ارجع بعدين.',
  progressNote: 'التقدم محفوظ على هالجهاز.',
  resetProgress: 'مسح التقدم',
  resetConfirm: 'بدك تمسح كل التقدم على هالجهاز؟',
  syrian: 'سوري',
  msaNote: 'فصحى',
  footer: 'نسخة تجريبية. المحتوى بحاجة مراجعة من مدرس سوري قبل النشر.',
  language: 'اللغة',
  remaining: 'باقي',
  account: 'الحساب',
  signIn: 'سجّل دخول لتحفظ تقدمك',
  emailLabel: 'الإيميل',
  sendLink: 'ابعتلي رابط الدخول',
  linkSent: 'شوف إيميلك، بعتنالك رابط الدخول.',
  signedInAs: 'داخل باسم',
  signOut: 'تسجيل خروج',
  syncOk: 'تقدمك متزامن على كل أجهزتك.',
  syncError: 'ما قدرنا نزامن هلق. تقدمك لسا محفوظ على هالجهاز.',
  deleteAccount: 'حذف الحساب',
  deleteConfirm: 'بدك تحذف حسابك وكل تقدمك المحفوظ؟ ما فيك ترجع عنها.',
  deleteFailed: 'ما قدرنا نحذف الحساب. جرّب مرة تانية.',
  theme: 'الوضع الفاتح أو الغامق',
};

const DICTS: Record<Locale, Dict> = { en, sv, ar, de, fr, ru, uk };

export function t(locale: Locale): Dict {
  return DICTS[locale];
}
