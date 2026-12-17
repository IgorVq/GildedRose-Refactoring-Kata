import { Item, GildedRose } from '@/gilded-rose';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';

// Fait passer une journée sur un seul objet et renvoie cet objet.
function updateOnce(name: string, sellIn: number, quality: number): Item {
  const gildedRose = new GildedRose([new Item(name, sellIn, quality)]);
  return gildedRose.updateQuality()[0];
}

describe('Objet normal', () => {
  it('perd 1 en sellIn et 1 en qualité chaque jour', () => {
    const item = updateOnce('Elixir of the Mongoose', 10, 20);

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('perd 2 en qualité une fois la date dépassée', () => {
    const item = updateOnce('Elixir of the Mongoose', 0, 20);

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(18);
  });

  it.each([
    { sellIn: 10, quality: 0 },
    { sellIn: 10, quality: 1 },
    { sellIn: 0, quality: 1 },
    { sellIn: 0, quality: 2 },
  ])('ne descend jamais sous 0 (sellIn $sellIn, qualité $quality)', ({ sellIn, quality }) => {
    const item = updateOnce('Elixir of the Mongoose', sellIn, quality);

    expect(item.quality).toBe(0);
  });
});

describe('Aged Brie', () => {
  it('gagne 1 en qualité chaque jour', () => {
    const item = updateOnce(AGED_BRIE, 10, 20);

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(21);
  });

  it('gagne 2 en qualité une fois la date dépassée', () => {
    const item = updateOnce(AGED_BRIE, 0, 20);

    expect(item.quality).toBe(22);
  });

  it.each([
    { sellIn: 10, quality: 50 },
    { sellIn: 0, quality: 49 },
    { sellIn: 0, quality: 48 },
  ])('ne dépasse jamais 50 (sellIn $sellIn, qualité $quality)', ({ sellIn, quality }) => {
    const item = updateOnce(AGED_BRIE, sellIn, quality);

    expect(item.quality).toBe(50);
  });
});

describe('Sulfuras', () => {
  it.each([{ sellIn: 10 }, { sellIn: 0 }, { sellIn: -1 }])(
    'ne change jamais (sellIn $sellIn)',
    ({ sellIn }) => {
      const item = updateOnce(SULFURAS, sellIn, 80);

      expect(item.sellIn).toBe(sellIn);
      expect(item.quality).toBe(80);
    }
  );
});

describe('Backstage passes', () => {
  // On teste de chaque côté des limites : 11/10, 6/5 et 1/0.
  it.each([
    { sellIn: 11, expected: 21 },
    { sellIn: 10, expected: 22 },
    { sellIn: 6, expected: 22 },
    { sellIn: 5, expected: 23 },
    { sellIn: 1, expected: 23 },
    { sellIn: 0, expected: 0 },
  ])('à $sellIn jours, la qualité passe de 20 à $expected', ({ sellIn, expected }) => {
    const item = updateOnce(BACKSTAGE, sellIn, 20);

    expect(item.sellIn).toBe(sellIn - 1);
    expect(item.quality).toBe(expected);
  });

  it.each([
    { sellIn: 11, quality: 50 },
    { sellIn: 10, quality: 49 },
    { sellIn: 10, quality: 48 },
    { sellIn: 5, quality: 48 },
    { sellIn: 5, quality: 47 },
  ])('ne dépasse jamais 50 (sellIn $sellIn, qualité $quality)', ({ sellIn, quality }) => {
    const item = updateOnce(BACKSTAGE, sellIn, quality);

    expect(item.quality).toBe(50);
  });
});

describe('Conjured', () => {
  it('perd 2 en qualité chaque jour', () => {
    const item = updateOnce('Conjured Mana Cake', 10, 20);

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(18);
  });

  it.each([
    { sellIn: 1, expected: 18 },
    { sellIn: 0, expected: 16 },
  ])('à $sellIn jours, la qualité passe de 20 à $expected', ({ sellIn, expected }) => {
    const item = updateOnce('Conjured Mana Cake', sellIn, 20);

    expect(item.quality).toBe(expected);
  });

  it.each([
    { sellIn: 10, quality: 1 },
    { sellIn: 0, quality: 3 },
  ])('ne descend jamais sous 0 (sellIn $sellIn, qualité $quality)', ({ sellIn, quality }) => {
    const item = updateOnce('Conjured Mana Cake', sellIn, quality);

    expect(item.quality).toBe(0);
  });

  it('concerne tous les objets dont le nom commence par « Conjured »', () => {
    const item = updateOnce('Conjured Sword', 10, 20);

    expect(item.quality).toBe(18);
  });
});
