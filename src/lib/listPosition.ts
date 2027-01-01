import { POKEMON_ITEM_SIZE, POKEMON_PAGE_SIZE } from '@/constants';

export interface ListPosition {
  offset: number;
  columns: number;
  index?: number;
}

const isCount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

export const toListPosition = (value: unknown): ListPosition | undefined => {
  if (typeof value !== 'object' || value === null) return;

  const { offset, columns, index } = value as Partial<ListPosition>;
  if (!isCount(offset) || !isCount(columns)) return;
  if (index !== undefined && !isCount(index)) return;
  if (!Number.isInteger(columns) || columns < 1) return;

  return {
    offset,
    columns,
    index: index === undefined ? undefined : Math.floor(index),
  };
};

export const getRowIndex = (offset: number): number =>
  Math.floor(offset / POKEMON_ITEM_SIZE);

export const getPage = (index: number): number =>
  Math.floor(index / POKEMON_PAGE_SIZE);

export const getRestoreOffset = (
  position: ListPosition,
  columns: number,
): number => {
  if (position.columns === columns) return position.offset;

  const index =
    position.index ?? getRowIndex(position.offset) * position.columns;

  return Math.floor(index / columns) * POKEMON_ITEM_SIZE;
};
