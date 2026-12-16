import type { Item } from '../gilded-rose';
import { PerishableUpdater } from './PerishableUpdater';

/** Se bonifie avec le temps, deux fois plus vite une fois la date dépassée. */
export class AgingUpdater extends PerishableUpdater {
  protected updateQuality(item: Item): void {
    this.increaseQuality(item, this.isExpired(item) ? 2 : 1);
  }
}
