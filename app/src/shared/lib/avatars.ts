export interface AvatarFrame {
  id: string;
  label: string;
  labelRu: string;
  class: string;
}

export interface AvatarBackground {
  id: string;
  label: string;
  labelRu: string;
  class: string;
}

export const AVATAR_FRAMES: AvatarFrame[] = [
  { id: 'none', label: 'None', labelRu: 'Нет', class: '' },
  { id: 'gold', label: 'Gold', labelRu: 'Золото', class: 'ring-4 ring-yellow-400' },
  { id: 'silver', label: 'Silver', labelRu: 'Серебро', class: 'ring-4 ring-gray-300' },
  { id: 'blue', label: 'Blue', labelRu: 'Синяя', class: 'ring-4 ring-blue-400' },
  { id: 'red', label: 'Red', labelRu: 'Красная', class: 'ring-4 ring-red-400' },
  { id: 'rainbow', label: 'Rainbow', labelRu: 'Радуга', class: 'ring-4 ring-purple-500 animate-pulse' },
];

export const AVATAR_BACKGROUNDS: AvatarBackground[] = [
  { id: 'blue', label: 'Blue', labelRu: 'Синий', class: 'from-blue-500 to-blue-600' },
  { id: 'purple', label: 'Purple', labelRu: 'Фиолетовый', class: 'from-purple-500 to-purple-600' },
  { id: 'green', label: 'Green', labelRu: 'Зелёный', class: 'from-green-500 to-green-600' },
  { id: 'red', label: 'Red', labelRu: 'Красный', class: 'from-red-500 to-red-600' },
  { id: 'orange', label: 'Orange', labelRu: 'Оранжевый', class: 'from-orange-500 to-orange-600' },
  { id: 'pink', label: 'Pink', labelRu: 'Розовый', class: 'from-pink-500 to-pink-600' },
  { id: 'sunset', label: 'Sunset', labelRu: 'Закат', class: 'from-orange-400 to-pink-600' },
  { id: 'ocean', label: 'Ocean', labelRu: 'Океан', class: 'from-blue-400 to-cyan-600' },
  { id: 'forest', label: 'Forest', labelRu: 'Лес', class: 'from-green-400 to-emerald-700' },
  { id: 'night', label: 'Night', labelRu: 'Ночь', class: 'from-indigo-600 to-purple-900' },
];

export const AVATARS = [
  '😀', '😎', '🤓', '😇', '🥳',
  '🤠', '👻', '🤖', '👽', '🦸',
  '🧙', '🧛', '🧝', '🧞', '🧚',
  '🐶', '🐱', '🦊', '🐻', '🐼',
  '🦁', '🐯', '🐸', '🐵', '🐔',
  '🦄', '🦉', '🦅', '🐺', '🐉',
];

export const getRandomAvatar = (): string => {
  return AVATARS[Math.floor(Math.random() * AVATARS.length)];
};
