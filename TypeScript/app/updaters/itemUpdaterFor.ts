import type { Item } from '../gilded-rose';
import { AgingUpdater } from './AgingUpdater';
import { BackstagePassUpdater } from './BackstagePassUpdater';
import { DegradingUpdater } from './DegradingUpdater';
import type { ItemUpdater } from './ItemUpdater';
import { LegendaryUpdater } from './LegendaryUpdater';

interface UpdaterRule {
  matches(name: string): boolean;
  updater: ItemUpdater;
}

// Pour ajouter un type d'objet : ajouter une ligne ici, sans toucher à GildedRose.
const rules: UpdaterRule[] = [
  { matches: (name) => name === 'Aged Brie', updater: new AgingUpdater() },
  { matches: (name) => name === 'Sulfuras, Hand of Ragnaros', updater: new LegendaryUpdater() },
  { matches: (name) => name === 'Backstage passes to a TAFKAL80ETC concert', updater: new BackstagePassUpdater() },
  { matches: (name) => name.startsWith('Conjured'), updater: new DegradingUpdater(2) },
];

// Un nom inconnu est un objet normal.
const normalUpdater = new DegradingUpdater(1);

export function itemUpdaterFor(item: Item): ItemUpdater {
  return rules.find((rule) => rule.matches(item.name))?.updater ?? normalUpdater;
}
