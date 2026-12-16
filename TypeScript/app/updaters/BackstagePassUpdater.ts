import type { Item } from '../gilded-rose';
import { PerishableUpdater } from './PerishableUpdater';

/** Prend de la valeur à l'approche du concert, puis ne vaut plus rien. */
export class BackstagePassUpdater extends PerishableUpdater {
  protected updateQuality(item: Item): void {
    if (this.isExpired(item)) {
      item.quality = 0;
    } else {
      this.increaseQuality(item, this.dailyGain(item.sellIn));
    }
  }

  private dailyGain(daysLeft: number): number {
    if (daysLeft <= 5) return 3;
    if (daysLeft <= 10) return 2;
    return 1;
  }
}
