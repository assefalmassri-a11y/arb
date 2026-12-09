import type { Locale } from './i18n';
import type { BadgeKind } from './badges';

/**
 * Interface text for badges. Each badge kind has a title and a description;
 * `{n}` is the badge's number (days, words, points, level…), filled with fmt().
 */
type Text = [title: string, desc: string];
type BadgeDict = {
  badges: string;
  badgesIntro: string;
  earnedCount: string;
  newBadge: string;
  youHaveBadges: string;
  seeBadges: string;
  earnedOn: string;
  close: string;
  kinds: Record<BadgeKind, Text>;
};

const en: BadgeDict = {
  badges: 'Badges',
  badgesIntro: 'Collect badges as you learn: finish levels, keep your streak, learn new words. Grey badges show how far you are.',
  earnedCount: '{n} of {total} earned',
  newBadge: 'New badge!',
  youHaveBadges: 'You already have {n} badges.',
  seeBadges: 'See badges',
  earnedOn: 'Earned {date}',
  close: 'Close',
  kinds: {
    firstLesson: ['First step', 'Finish your first lesson.'],
    letters: ['Alphabet', 'Finish all {n} letter lessons.'],
    level: ['Level {n}', 'Finish level {n} or pass its level test.'],
    perfect: ['Perfect score', 'Score 100% in a lesson.'],
    streak: ['{n} days in a row', 'Learn on {n} days in a row.'],
    goalDays: ['Goal getter', 'Reach the daily goal on {n} days.'],
    words: ['{n} words', 'Answer {n} different words correctly.'],
    xp: ['{n} points', 'Earn {n} points in total.'],
    story: ['First story', 'Read a story to the end.'],
    allStories: ['Bookworm', 'Read all {n} stories.'],
    grammar: ['Grammar pro', 'Finish all {n} grammar and numbers topics.'],
    dictation: ['Good ears', 'Finish a dictation.'],
    write: ['Writer', 'Write {n} letters correctly.'],
    writeMemory: ['Calligrapher', 'Write all {n} letters from memory.'],
  },
};

const sv: BadgeDict = {
  badges: 'Märken',
  badgesIntro: 'Samla märken medan du lär dig: klara nivåer, håll din svit, lär dig nya ord. Gråa märken visar hur långt du har kommit.',
  earnedCount: '{n} av {total} tagna',
  newBadge: 'Nytt märke!',
  youHaveBadges: 'Du har redan {n} märken.',
  seeBadges: 'Visa märken',
  earnedOn: 'Taget {date}',
  close: 'Stäng',
  kinds: {
    firstLesson: ['Första steget', 'Klara din första lektion.'],
    letters: ['Alfabetet', 'Klara alla {n} bokstavslektioner.'],
    level: ['Nivå {n}', 'Klara nivå {n} eller dess nivåtest.'],
    perfect: ['Fullt poäng', 'Få 100 % på en lektion.'],
    streak: ['{n} dagar i rad', 'Lär dig {n} dagar i rad.'],
    goalDays: ['Målmedveten', 'Nå dagsmålet {n} dagar.'],
    words: ['{n} ord', 'Svara rätt på {n} olika ord.'],
    xp: ['{n} poäng', 'Samla {n} poäng totalt.'],
    story: ['Första berättelsen', 'Läs en berättelse till slutet.'],
    allStories: ['Bokmal', 'Läs alla {n} berättelser.'],
    grammar: ['Grammatikproffs', 'Klara alla {n} avsnitt om grammatik och tal.'],
    dictation: ['Bra öron', 'Gör klart en diktamen.'],
    write: ['Skribent', 'Skriv {n} bokstäver rätt.'],
    writeMemory: ['Kalligraf', 'Skriv alla {n} bokstäver ur minnet.'],
  },
};

const ar: BadgeDict = {
  badges: 'الشارات',
  badgesIntro: 'اجمع الشارات وأنت تتعلّم: أنهِ المستويات، وحافظ على أيامك المتتالية، وتعلّم كلمات جديدة. الشارات الرمادية تُريك كم بقي لك.',
  earnedCount: '{n} من {total}',
  newBadge: 'شارة جديدة!',
  youHaveBadges: 'عدد شاراتك حتى الآن: {n}.',
  seeBadges: 'عرض الشارات',
  earnedOn: 'حصلت عليها في {date}',
  close: 'إغلاق',
  kinds: {
    firstLesson: ['الخطوة الأولى', 'أنهِ درسك الأول.'],
    letters: ['الأبجدية', 'أنهِ دروس الحروف كلها ({n}).'],
    level: ['المستوى {n}', 'أنهِ المستوى {n} أو انجح في اختباره.'],
    perfect: ['علامة كاملة', 'احصل على 100٪ في درس.'],
    streak: ['أيام متتالية: {n}', 'تعلّم أياماً متتالية عددها {n}.'],
    goalDays: ['صاحب الهدف', 'حقّق الهدف اليومي في أيام عددها {n}.'],
    words: ['كلمات: {n}', 'أجب إجابة صحيحة عن كلمات مختلفة عددها {n}.'],
    xp: ['نقاط: {n}', 'اجمع نقاطاً مجموعها {n}.'],
    story: ['القصة الأولى', 'اقرأ قصة حتى النهاية.'],
    allStories: ['محبّ القراءة', 'اقرأ القصص كلها ({n}).'],
    grammar: ['خبير القواعد', 'أنهِ مواضيع القواعد والأعداد كلها ({n}).'],
    dictation: ['أذن واعية', 'أنهِ إملاءً واحداً.'],
    write: ['الكاتب', 'اكتب حروفاً عددها {n} كتابة صحيحة.'],
    writeMemory: ['الخطّاط', 'اكتب الحروف كلها ({n}) من الذاكرة.'],
  },
};

const de: BadgeDict = {
  badges: 'Abzeichen',
  badgesIntro: 'Sammle Abzeichen beim Lernen: schließe Stufen ab, halte deine Serie, lerne neue Wörter. Graue Abzeichen zeigen, wie weit du bist.',
  earnedCount: '{n} von {total} erreicht',
  newBadge: 'Neues Abzeichen!',
  youHaveBadges: 'Du hast schon {n} Abzeichen.',
  seeBadges: 'Abzeichen ansehen',
  earnedOn: 'Erreicht am {date}',
  close: 'Schließen',
  kinds: {
    firstLesson: ['Erster Schritt', 'Schließe deine erste Lektion ab.'],
    letters: ['Alphabet', 'Schließe alle {n} Buchstabenlektionen ab.'],
    level: ['Stufe {n}', 'Schließe Stufe {n} ab oder bestehe ihren Stufentest.'],
    perfect: ['Volle Punktzahl', 'Erreiche 100 % in einer Lektion.'],
    streak: ['{n} Tage in Folge', 'Lerne an {n} Tagen in Folge.'],
    goalDays: ['Zielstrebig', 'Erreiche das Tagesziel an {n} Tagen.'],
    words: ['{n} Wörter', 'Beantworte {n} verschiedene Wörter richtig.'],
    xp: ['{n} Punkte', 'Sammle insgesamt {n} Punkte.'],
    story: ['Erste Geschichte', 'Lies eine Geschichte bis zum Ende.'],
    allStories: ['Bücherwurm', 'Lies alle {n} Geschichten.'],
    grammar: ['Grammatik-Profi', 'Schließe alle {n} Themen zu Grammatik und Zahlen ab.'],
    dictation: ['Gute Ohren', 'Schließe ein Diktat ab.'],
    write: ['Schreiber', 'Schreibe {n} Buchstaben richtig.'],
    writeMemory: ['Kalligraf', 'Schreibe alle {n} Buchstaben aus dem Gedächtnis.'],
  },
};

const fr: BadgeDict = {
  badges: 'Badges',
  badgesIntro: 'Gagne des badges en apprenant : termine des niveaux, garde ta série, apprends de nouveaux mots. Les badges gris montrent où tu en es.',
  earnedCount: '{n} sur {total} obtenus',
  newBadge: 'Nouveau badge !',
  youHaveBadges: 'Tu as déjà {n} badges.',
  seeBadges: 'Voir les badges',
  earnedOn: 'Obtenu le {date}',
  close: 'Fermer',
  kinds: {
    firstLesson: ['Premier pas', 'Termine ta première leçon.'],
    letters: ['Alphabet', 'Termine les {n} leçons de lettres.'],
    level: ['Niveau {n}', 'Termine le niveau {n} ou réussis son test.'],
    perfect: ['Sans faute', 'Obtiens 100 % à une leçon.'],
    streak: ['{n} jours de suite', 'Apprends {n} jours de suite.'],
    goalDays: ['Objectif atteint', 'Atteins l’objectif du jour {n} jours.'],
    words: ['{n} mots', 'Réponds juste à {n} mots différents.'],
    xp: ['{n} points', 'Gagne {n} points au total.'],
    story: ['Première histoire', 'Lis une histoire jusqu’au bout.'],
    allStories: ['Rat de bibliothèque', 'Lis les {n} histoires.'],
    grammar: ['Pro de la grammaire', 'Termine les {n} thèmes de grammaire et de nombres.'],
    dictation: ['Bonne oreille', 'Termine une dictée.'],
    write: ['Écrivain', 'Écris {n} lettres correctement.'],
    writeMemory: ['Calligraphe', 'Écris les {n} lettres de mémoire.'],
  },
};

const ru: BadgeDict = {
  badges: 'Значки',
  badgesIntro: 'Собирайте значки по ходу учёбы: проходите уровни, держите серию, учите новые слова. Серые значки показывают ваш прогресс.',
  earnedCount: 'Получено {n} из {total}',
  newBadge: 'Новый значок!',
  youHaveBadges: 'У вас уже есть значков: {n}.',
  seeBadges: 'Посмотреть значки',
  earnedOn: 'Получен {date}',
  close: 'Закрыть',
  kinds: {
    firstLesson: ['Первый шаг', 'Пройдите первый урок.'],
    letters: ['Алфавит', 'Пройдите все уроки букв ({n}).'],
    level: ['Уровень {n}', 'Пройдите уровень {n} или сдайте его тест.'],
    perfect: ['Без ошибок', 'Наберите 100% в уроке.'],
    streak: ['Дней подряд: {n}', 'Дней подряд с занятиями: {n}.'],
    goalDays: ['Цель достигнута', 'Выполните дневную цель в {n} днях.'],
    words: ['Слов: {n}', 'Правильно ответьте на {n} разных слов.'],
    xp: ['Очков: {n}', 'Наберите всего {n} очков.'],
    story: ['Первый рассказ', 'Прочитайте рассказ до конца.'],
    allStories: ['Книголюб', 'Прочитайте все рассказы ({n}).'],
    grammar: ['Знаток грамматики', 'Пройдите все темы по грамматике и числам ({n}).'],
    dictation: ['Чуткий слух', 'Напишите диктант.'],
    write: ['Писатель', 'Правильно напишите {n} букв.'],
    writeMemory: ['Каллиграф', 'Напишите все буквы ({n}) по памяти.'],
  },
};

const uk: BadgeDict = {
  badges: 'Значки',
  badgesIntro: 'Збирайте значки під час навчання: проходьте рівні, тримайте серію, вивчайте нові слова. Сірі значки показують ваш поступ.',
  earnedCount: 'Отримано {n} з {total}',
  newBadge: 'Новий значок!',
  youHaveBadges: 'У вас уже є значків: {n}.',
  seeBadges: 'Переглянути значки',
  earnedOn: 'Отримано {date}',
  close: 'Закрити',
  kinds: {
    firstLesson: ['Перший крок', 'Пройдіть перший урок.'],
    letters: ['Абетка', 'Пройдіть усі уроки літер ({n}).'],
    level: ['Рівень {n}', 'Пройдіть рівень {n} або складіть його тест.'],
    perfect: ['Без помилок', 'Наберіть 100% в уроці.'],
    streak: ['Днів поспіль: {n}', 'Днів поспіль із навчанням: {n}.'],
    goalDays: ['Мету досягнуто', 'Виконайте денну мету в {n} днях.'],
    words: ['Слів: {n}', 'Правильно дайте відповідь на {n} різних слів.'],
    xp: ['Балів: {n}', 'Наберіть загалом {n} балів.'],
    story: ['Перше оповідання', 'Прочитайте оповідання до кінця.'],
    allStories: ['Книголюб', 'Прочитайте всі оповідання ({n}).'],
    grammar: ['Знавець граматики', 'Пройдіть усі теми з граматики й чисел ({n}).'],
    dictation: ['Чутливе вухо', 'Напишіть диктант.'],
    write: ['Письменник', 'Правильно напишіть {n} літер.'],
    writeMemory: ['Каліграф', 'Напишіть усі літери ({n}) з памʼяті.'],
  },
};

const DICTS: Record<Locale, BadgeDict> = { en, sv, ar, de, fr, ru, uk };

export function tb(locale: Locale): BadgeDict {
  return DICTS[locale];
}
