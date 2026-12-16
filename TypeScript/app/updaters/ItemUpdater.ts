import type { Item } from '../gilded-rose';

/** Fait passer une journée à un objet. */
export interface ItemUpdater {
  update(item: Item): void;
}

/** Choisit la règle à appliquer à un objet. */
export type ItemUpdaterSelector = (item: Item) => ItemUpdater;
