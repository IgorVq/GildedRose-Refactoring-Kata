import type { Item } from '../gilded-rose';
import type { ItemUpdater } from './ItemUpdater';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

/**
 * Partie commune aux objets qui ont une date limite : la qualité évolue, puis
 * un jour passe. Chaque classe enfant dit seulement comment la qualité évolue.
 */
export abstract class PerishableUpdater implements ItemUpdater {
  update(item: Item): void {
    this.updateQuality(item);
    item.sellIn -= 1;
  }

  protected abstract updateQuality(item: Item): void;

  protected isExpired(item: Item): boolean {
    return item.sellIn <= 0;
  }

  protected increaseQuality(item: Item, amount: number): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = Math.min(MAX_QUALITY, item.quality + amount);
    }
  }

  protected decreaseQuality(item: Item, amount: number): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = Math.max(MIN_QUALITY, item.quality - amount);
    }
  }
}
