import type { Board, Question, TranslatedText } from './types';

const createQuestion = (
  id: string,
  text: TranslatedText,
  answer: string[],
  value: number,
  type: 'regular' | 'cat' | 'auction' | 'double' = 'regular',
  mediaUrl?: string,
): Question => ({
  id,
  text,
  answer,
  value,
  type,
  ...(mediaUrl ? { mediaUrl, mediaType: 'image' as const } : {}),
});
// Все вопросы были сгенерированы chatgpt
export const round1Board: Board = {
  topics: [
    {
      id: 'startups',
      name: { en: 'Startups', ru: 'Стартапы' },
      questions: [
        createQuestion('s1', { en: 'This company started in a garage in 1976', ru: 'Эта компания началась в гараже в 1976 году' }, ['Apple'], 100),
        createQuestion('s2', { en: 'Elon Musk founded this company in 2002', ru: 'Илон Маск основал эту компанию в 2002 году' }, ['SpaceX'], 200, 'cat'),
        createQuestion('s3', { en: 'Originally called BackRub, now the most popular search engine', ru: 'Изначально называлась BackRub, сейчас самая популярная поисковая система' }, ['Google'], 300, 'double'),
        createQuestion('s4', { en: 'Started as an online bookstore in 1994', ru: 'Начинался как интернет-магазин книг в 1994 году' }, ['Amazon'], 400),
        createQuestion('s5', { en: 'Mark Zuckerberg launched this social network from his dorm room', ru: 'Марк Цукерберг запустил эту социальную сеть из своей комнаты в общежитии' }, ['Facebook'], 500),
      ],
    },
    {
      id: 'programming',
      name: { en: 'Programming Languages', ru: 'Языки программирования' },
      questions: [
        createQuestion('p1', { en: 'Language named after a British comedy group', ru: 'Язык программирования, названный в честь британской комедийной группы' }, ['Python'], 100),
        createQuestion('p2', { en: 'Java was originally developed by this company', ru: 'Java изначально была разработана этой компанией' }, ['Sun Microsystems'], 200),
        createQuestion('p3', { en: 'This language was created by Brendan Eich in just 10 days', ru: 'Этот язык был создан Бренданом Айком всего за 10 дней' }, ['JavaScript'], 300, 'auction'),
        createQuestion('p4', { en: 'Language with a crab as its unofficial mascot', ru: 'Язык с крабом в качестве неофициального талисмана' }, ['Rust'], 400),
        createQuestion('p5', { en: 'Created by Guido van Rossum, named after his favorite show', ru: 'Создан Гвидо ван Россумом, назван в честь его любимого шоу' }, ['Python'], 500),
      ],
    },
    {
      id: 'memes',
      name: { en: 'Internet Culture', ru: 'Интернет-культура' },
      questions: [
        createQuestion('m1', { en: 'Cat who became famous for being perpetually grumpy', ru: 'Кот, ставший знаменитым своим вечно недовольным видом' }, ['Grumpy Cat'], 100, 'regular'),
        createQuestion('m2', { en: 'Classic meme: "One does not simply..."', ru: 'Классический мем: «Нельзя просто так взять и...»' }, ['walk into Mordor'], 200),
        createQuestion('m3', { en: 'Doge is based on this dog breed', ru: 'Мем Doge основан на этой породе собак' }, ['Shiba Inu'], 300),
        createQuestion('m4', { en: 'Rick Astley song used for rickrolling', ru: 'Песня Рика Эстли, использовавшаяся для риккролинга' }, ['Never Gonna Give You Up'], 400, 'cat'),
        createQuestion('m5', { en: 'This frog became a symbol of internet culture', ru: 'Этот лягушонок стал символом интернет-культуры' }, ['Pepe'], 500),
      ],
    },
    {
      id: 'egypt',
      name: { en: 'Ancient Egypt', ru: 'Древний Египет' },
      questions: [
        createQuestion('e1', { en: 'Sun god and king of the gods', ru: 'Бог солнца и царь богов' }, ['Ra'], 100),
        createQuestion('e2', { en: 'God of the afterlife with a jackal head', ru: 'Бог загробного мира с головой шакала' }, ['Anubis'], 200),
        createQuestion('e3', { en: 'Goddess of cats, fertility, and protection', ru: 'Богиня кошек, плодородия и защиты' }, ['Bastet'], 300, 'double'),
        createQuestion('e4', { en: 'God of chaos and deserts', ru: 'Бог хаоса и пустынь' }, ['Set'], 400, 'auction'),
        createQuestion('e5', { en: 'Goddess of magic and wife of Osiris', ru: 'Богиня магии и жена Осириса' }, ['Isis'], 500),
      ],
    },
    {
      id: 'artists',
      name: { en: 'Famous Artists', ru: 'Известные художники' },
      questions: [
        createQuestion('a1', { en: 'Painted the Mona Lisa', ru: 'Написал Мону Лизу' }, ['Leonardo da Vinci'], 100, 'regular', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/300px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg'),
        createQuestion('a2', { en: 'Cut off his own ear', ru: 'Отрезал себе ухо' }, ['Vincent van Gogh'], 200),
        createQuestion('a3', { en: 'Painted the ceiling of the Sistine Chapel', ru: 'Расписал потолок Сикстинской капеллы' }, ['Michelangelo'], 300),
        createQuestion('a4', { en: 'Spanish painter famous for Guernica', ru: 'Испанский художник, известный картиной «Герника»' }, ['Pablo Picasso'], 400),
        createQuestion('a5', { en: 'Painted The Starry Night', ru: 'Написал «Звёздную ночь»' }, ['Van Gogh'], 500, 'regular', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/800px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'),
      ],
    },
    {
      id: 'math',
      name: { en: 'Mathematics', ru: 'Математика' },
      questions: [
        createQuestion('ma1', { en: 'Square root of 144', ru: 'Квадратный корень из 144' }, ['12'], 100),
        createQuestion('ma2', { en: 'Number of degrees in a circle', ru: 'Количество градусов в окружности' }, ['360'], 200),
        createQuestion('ma3', { en: 'First three digits of Pi', ru: 'Первые три цифры числа Пи' }, ['3.14'], 300),
        createQuestion('ma4', { en: 'Famous theorem: a² + b² = c²', ru: 'Знаменитая теорема: a² + b² = c²' }, ['Pythagorean theorem', 'Теорема Пифагора'], 400),
        createQuestion('ma5', { en: 'The only even prime number', ru: 'Единственное чётное простое число' }, ['2'], 500),
      ],
    },
  ],
};

export const round2Board: Board = {
  topics: [
    {
      id: 'space',
      name: { en: 'Space Exploration', ru: 'Космос' },
      questions: [
        createQuestion('sp1', { en: 'First human in space', ru: 'Первый человек в космосе' }, ['Yuri Gagarin', 'Юрий Гагарин'], 200, 'regular'),
        createQuestion('sp2', { en: 'Planet known as the Red Planet', ru: 'Планета, известная как Красная планета' }, ['Mars', 'Марс'], 400, 'cat'),
        createQuestion('sp3', { en: 'Year of the first moon landing', ru: 'Год первой высадки на Луну' }, ['1969'], 600, 'double'),
        createQuestion('sp4', { en: 'Largest planet in our solar system', ru: 'Крупнейшая планета Солнечной системы' }, ['Jupiter', 'Юпитер'], 800, 'auction'),
        createQuestion('sp5', { en: 'NASA rover that landed on Mars in 2021', ru: 'Марсоход NASA, приземлившийся на Марс в 2021 году' }, ['Perseverance'], 1000),
      ],
    },
    {
      id: 'movies',
      name: { en: 'Cinema', ru: 'Кино' },
      questions: [
        createQuestion('mo1', { en: 'Director of Inception and Interstellar', ru: 'Режиссёр фильмов «Начало» и «Интерстеллар»' }, ['Christopher Nolan'], 200),
        createQuestion('mo2', { en: 'Highest-grossing film of all time', ru: 'Самый кассовый фильм всех времён' }, ['Avatar'], 400),
        createQuestion('mo3', { en: 'Actor who played Iron Man', ru: 'Актёр, сыгравший Железного Человека' }, ['Robert Downey Jr'], 600),
        createQuestion('mo4', { en: 'Film that won the most Oscars', ru: 'Фильм, получивший наибольшее количество «Оскаров»' }, ['Ben-Hur'], 800),
        createQuestion('mo5', { en: 'Director of Pulp Fiction', ru: 'Режиссёр «Криминального чтива»' }, ['Quentin Tarantino'], 1000, 'cat'),
      ],
    },
    {
      id: 'science',
      name: { en: 'Scientific Discoveries', ru: 'Открытия науки' },
      questions: [
        createQuestion('sc1', { en: 'Scientist who developed the theory of relativity', ru: 'Учёный, разработавший теорию относительности' }, ['Einstein', 'Эйнштейн'], 200),
        createQuestion('sc2', { en: 'Element with the chemical symbol Au', ru: 'Элемент с химическим символом Au' }, ['Gold', 'Золото'], 400, 'regular'),
        createQuestion('sc3', { en: 'Speed of light in meters per second', ru: 'Скорость света в метрах в секунду' }, ['299792458'], 600, 'auction'),
        createQuestion('sc4', { en: 'Discoverer of penicillin', ru: 'Первооткрыватель пенициллина' }, ['Alexander Fleming', 'Александр Флеминг'], 800),
        createQuestion('sc5', { en: 'Unit of electric current', ru: 'Единица измерения силы электрического тока' }, ['Ampere', 'Ампер'], 1000),
      ],
    },
    {
      id: 'music',
      name: { en: 'Music History', ru: 'История музыки' },
      questions: [
        createQuestion('mu1', { en: 'Band with the most #1 hits', ru: 'Группа с наибольшим количеством хитов №1' }, ['The Beatles'], 200),
        createQuestion('mu2', { en: 'Instrument with 88 keys', ru: 'Инструмент с 88 клавишами' }, ['Piano', 'Пианино', 'Рояль'], 400),
        createQuestion('mu3', { en: 'King of Pop', ru: 'Король поп-музыки' }, ['Michael Jackson', 'Майкл Джексон'], 600, 'double'),
        createQuestion('mu4', { en: 'Composer of The Four Seasons', ru: 'Композитор «Времён года»' }, ['Vivaldi', 'Вивальди'], 800),
        createQuestion('mu5', { en: 'Country where reggae originated', ru: 'Страна происхождения регги' }, ['Jamaica', 'Ямайка'], 1000),
      ],
    },
    {
      id: 'geography',
      name: { en: 'World Geography', ru: 'География мира' },
      questions: [
        createQuestion('g1', { en: 'Capital of Australia', ru: 'Столица Австралии' }, ['Canberra', 'Канберра'], 200),
        createQuestion('g2', { en: 'Longest river in the world', ru: 'Самая длинная река в мире' }, ['Nile', 'Нил'], 400),
        createQuestion('g3', { en: 'Smallest country in the world', ru: 'Самая маленькая страна в мире' }, ['Vatican City', 'Ватикан'], 600),
        createQuestion('g4', { en: 'Mountain range containing Everest', ru: 'Горный хребет, в котором находится Эверест' }, ['Himalayas', 'Гималаи'], 800, 'auction'),
        createQuestion('g5', { en: 'Largest desert in the world', ru: 'Крупнейшая пустыня в мире' }, ['Antarctica', 'Антарктика', 'Антарктида'], 1000),
      ],
    },
    {
      id: 'tech',
      name: { en: 'Technology', ru: 'Технологии' },
      questions: [
        createQuestion('t1', { en: 'Company that created the iPhone', ru: 'Компания, создавшая iPhone' }, ['Apple'], 200),
        createQuestion('t2', { en: 'Acronym for local area network', ru: 'Аббревиатура локальной вычислительной сети' }, ['LAN', 'ЛВС'], 400),
        createQuestion('t3', { en: 'Programming language for Android development', ru: 'Язык программирования для разработки под Android' }, ['Kotlin'], 600),
        createQuestion('t4', { en: 'Inventor of the World Wide Web', ru: 'Изобретатель Всемирной паутины' }, ['Tim Berners-Lee', 'Тим Бернерс-Ли'], 800),
        createQuestion('t5', { en: 'Year Bitcoin was created', ru: 'Год создания Bitcoin' }, ['2009'], 1000),
      ],
    },
  ],
};

export const catTopics = [
  { en: 'Architecture', ru: 'Архитектура' },
  { en: 'Sports', ru: 'Спорт' },
  { en: 'Literature', ru: 'Литература' },
  { en: 'Video Games', ru: 'Видеоигры' },
  { en: 'Mythology', ru: 'Мифология' },
  { en: 'Food & Cuisine', ru: 'Еда и кухня' },
  { en: 'Fashion', ru: 'Мода' },
  { en: 'Philosophy', ru: 'Философия' },
];

export const finalQuestion: Question = createQuestion(
  'final',
  { en: 'This programming paradigm emphasizes immutability and pure functions', ru: 'Эта парадигма программирования делает акцент на неизменяемости и чистых функциях' },
  ['Functional programming', 'Функциональное программирование'],
  0
);
