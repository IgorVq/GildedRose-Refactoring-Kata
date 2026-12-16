import type { ItemUpdaterSelector } from './updaters/ItemUpdater';
import { itemUpdaterFor } from './updaters/itemUpdaterFor';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(
    items = [] as Array<Item>,
    private readonly updaterFor: ItemUpdaterSelector = itemUpdaterFor
  ) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFor(item).update(item);
    }

    return this.items;
  }
}
