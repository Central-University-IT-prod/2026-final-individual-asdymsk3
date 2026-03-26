import type { Player, GameState } from '../../entities/game/model/types';

type GameStats = GameState['gameStats'];

const MEMES_EN = {
  winner: [
    '{name} didn\'t come to play — they came to dominate!',
    'Brains, beauty, and {name}. A triple threat!',
    '{name} has left the building… as champion!',
    'They said it couldn\'t be done. {name} didn\'t get the memo.',
    'The crown fits perfectly on {name}\'s head.',
    '{name}: 1, Everyone else: 0.',
  ],
  skilled: [
    '{name} answered correctly more times than most people breathe.',
    'If knowledge were money, {name} would be a billionaire.',
    '{name} makes the rest of us look like we skipped school.',
    'Google is probably jealous of {name}\'s search results.',
    'The encyclopedia called — it wants {name} back.',
  ],
  failed: [
    '{name} tried their best. Their best was… interesting.',
    '{name} answered questions like they were guessing pizza toppings.',
    'Wrong answers only? {name} speedran this quiz.',
    '{name} generously donated points to their opponents.',
    'Fun fact: {name} still had fun, and that\'s what matters!',
  ],
  negative: [
    '{name} has entered negative territory. A bold strategy.',
    'In an alternate universe, {name}\'s score is positive.',
    '{name} somehow owes the game money.',
    'Negative score? {name} is playing 4D chess.',
    '{name}\'s score went south faster than their confidence.',
  ],
  buzzer: [
    '{name}\'s finger was surgically attached to the buzzer.',
    'Fastest hands in the quiz: {name}.',
    '{name} buzzed in so fast the laws of physics complained.',
    'The buzzer? More like the {name}-er.',
    '{name} came for the buzz, not necessarily the answers.',
  ],
  neutral: [
    '{name} showed up, and that\'s already impressive.',
    'A solid performance by {name}. Solid like a rock.',
    '{name} played it cool. Very, very cool.',
    'Consistency is a virtue. {name} was consistently… there.',
    '{name}: neither the hero nor the villain. The sidekick.',
  ],
};

const MEMES_RU = {
  winner: [
    '{name} пришёл не играть — пришёл побеждать!',
    'Ум, харизма и {name}. Неудержимое трио.',
    '{name} покидает зал как чемпион!',
    'Говорили, что невозможно. {name} не слышал.',
    'Корона сидит на голове {name} как влитая.',
    '{name}: 1, Все остальные: 0.',
  ],
  skilled: [
    '{name} отвечал правильно чаще, чем другие дышат.',
    'Если бы знания были деньгами, {name} был бы миллиардером.',
    '{name} заставил всех почувствовать себя двоечниками.',
    'Гугл завидует ответам {name}.',
    'Энциклопедия позвонила — хочет вернуть {name}.',
  ],
  failed: [
    '{name} старался изо всех сил. Силы закончились быстро.',
    '{name} отвечал на вопросы, как будто угадывал начинку пиццы.',
    'Только неверные ответы? {name} прошёл викторину на спидране.',
    '{name} щедро подарил очки соперникам.',
    'Факт: {name} всё равно получил удовольствие, и это главное!',
  ],
  negative: [
    '{name} ушёл в минус. Смелая стратегия.',
    'В параллельной вселенной счёт {name} положительный.',
    '{name} теперь должен игре деньги.',
    'Отрицательный счёт? {name} играл в 4D-шахматы.',
    'Счёт {name} упал быстрее, чем его уверенность.',
  ],
  buzzer: [
    'Палец {name} был приклеен к кнопке.',
    'Самые быстрые руки на викторине: {name}.',
    '{name} нажимал кнопку так быстро, что физика возмутилась.',
    'Кнопка? Скорее кнопка-{name}.',
    '{name} пришёл за кнопкой, а не за ответами.',
  ],
  neutral: [
    '{name} пришёл, и это уже похвально.',
    'Крепкое выступление {name}. Крепкое, как скала.',
    '{name} держался хладнокровно. Очень, очень хладнокровно.',
    'Стабильность — добродетель. {name} был стабильно… здесь.',
    '{name}: ни герой, ни злодей. Скорее помощник.',
  ],
};

const pick = (arr: string[], name: string): string => {
  const phrase = arr[Math.floor(Math.random() * arr.length)];
  return phrase.replace(/{name}/g, name);
};

export const generateMeme = (
  player: Player,
  stats: GameStats,
  position: number,
  language: 'en' | 'ru'
): string => {
  const memes = language === 'ru' ? MEMES_RU : MEMES_EN;
  const correct = stats.correctAnswers[player.id] ?? 0;
  const wrong = stats.wrongAnswers[player.id] ?? 0;
  const buzzes = stats.buzzIns[player.id] ?? 0;

  const maxBuzzes = Math.max(...Object.values(stats.buzzIns).map(Number), 0);

  if (position === 0) return pick(memes.winner, player.name);
  if (player.score < 0) return pick(memes.negative, player.name);
  if (wrong > correct * 2) return pick(memes.failed, player.name);
  if (correct > wrong) return pick(memes.skilled, player.name);
  if (buzzes > 0 && buzzes === maxBuzzes) return pick(memes.buzzer, player.name);
  return pick(memes.neutral, player.name);
};
