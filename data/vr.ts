
export type Vector3Tuple = [number, number, number];

export type AmpouleData = {
  id: number;
  name: string;
  position: Vector3Tuple;
  placed: boolean;
};

export const ITEM_POSITIONS: Vector3Tuple[] = [
  [-5.35, 1.06, -0.35],
  [-5.00, 1.06, -0.35],
  [-4.65, 1.06, -0.35],
  [-4.30, 1.06, -0.35],
  [-3.95, 1.06, -0.35],
];

export const DEFAULT_ITEM_NAMES = [
  "Ответственные",
  "Рабочие группы",
  "Ассортимент",
  "Бюджет",
  "Закупка",
];

export function createInitialItems(names: string[]): AmpouleData[] {
  return ITEM_POSITIONS.map((position, index) => ({
    id: index + 1,
    name: names[index] ?? `Предмет ${index + 1}`,
    position: [...position] as Vector3Tuple,
    placed: false,
  }));
}

export const INITIAL_ITEMS = createInitialItems(DEFAULT_ITEM_NAMES);

export const SHELF_SLOTS = [
  [-0.9, 1.005, -5.1],
  [-0.45, 1.005, -5.1],
  [0, 1.005, -5.1],
  [0.45, 1.005, -5.1],
  [0.9, 1.005, -5.1],
] as const;
