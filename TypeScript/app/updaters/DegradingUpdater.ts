import type { Item } from '../gilded-rose';
import { PerishableUpdater } from './PerishableUpdater';

/** Perd de la qualité chaque jour, deux fois plus vite une fois la date dépassée. */
export class DegradingUpdater extends PerishableUpdater {
  constructor(private readonly dailyLoss: number) {
    super();
  }

  protected updateQuality(item: Item): void {
    this.decreaseQuality(item, this.isExpired(item) ? this.dailyLoss * 2 : this.dailyLoss);
  }
}
