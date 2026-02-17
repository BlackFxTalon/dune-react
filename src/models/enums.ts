export const SET_TYPES = [
  'Дюна Империя',
  'Расцвет Иксианцев',
  'Бессмертие',
  'Восстание',
  'Кровные узы',
  'Ландсраад',
  'Ордосы',
  'Тлейлаксу',
  'Тени Карфага',
  'Шехили',
  'Планы',
  'Нити судьбы',
] as const;

export const FACTION_TYPES = [
  'Император',
  'Гильдия Космогации',
  'Бене Гессерит',
  'Фримены',
] as const;

export const CELL_TYPES = [
  'Император',
  'Гильдия Космогации',
  'Бене Гессерит',
  'Фримены',
  'Ландсраад',
  'Населённый пункт',
  'Пустыня',
  'Шпион',
  'Другое',
] as const;

export const PROPERTY_TYPES = [
  'Бонус при покупке',
  'Балласт',
  'Сращивание',
  'Тлейлаксу',
  'Приказ',
  'Командная',
  'КООАМ',
] as const;

export type SetType = (typeof SET_TYPES)[number];
export type FactionType = (typeof FACTION_TYPES)[number];
export type CellType = (typeof CELL_TYPES)[number];
export type PropertyType = (typeof PROPERTY_TYPES)[number];
