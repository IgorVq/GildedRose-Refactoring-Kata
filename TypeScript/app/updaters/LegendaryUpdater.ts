import type { ItemUpdater } from './ItemUpdater';

/** Un objet légendaire ne change jamais : il n'y a rien à faire. */
export class LegendaryUpdater implements ItemUpdater {
  update(): void {}
}
