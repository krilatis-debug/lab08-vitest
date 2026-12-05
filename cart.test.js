import { describe, it, expect } from 'vitest';
import { addItem, removeItem, total, applyDiscount } from './cart.js';

describe('addItem', () => {
  it('додає новий товар', () => {
    expect(addItem([], { id: 1, price: 10, qty: 1 })).toEqual([{ id: 1, price: 10, qty: 1 }]);
  });

  it('збільшує кількість наявного товару', () => {
    const cart = [{ id: 1, price: 10, qty: 1 }];
    expect(addItem(cart, { id: 1, price: 10, qty: 2 })[0].qty).toBe(3);
  });

  it('не змінює вихідний кошик', () => {
    const cart = [{ id: 1, price: 10, qty: 1 }];
    addItem(cart, { id: 1, price: 10, qty: 1 });
    expect(cart[0].qty).toBe(1);
  });
});

describe('total', () => {
  it('дорівнює нулю для порожнього кошика', () => {
    expect(total([])).toBe(0);
  });

  it('рахує суму', () => {
    expect(
      total([
        { id: 1, price: 10, qty: 2 },
        { id: 2, price: 5, qty: 1 },
      ]),
    ).toBe(25);
  });
});

describe('applyDiscount', () => {
  it('застосовує знижку', () => {
    expect(applyDiscount(200, 10)).toBe(180);
  });

  it('коректно обробляє крайові знижки 0% та 100%', () => {
    expect(applyDiscount(200, 0)).toBe(200);
    expect(applyDiscount(200, 100)).toBe(0);
  });

  it('кидає помилку для некоректного відсотка', () => {
    expect(() => applyDiscount(100, 150)).toThrow(RangeError);
    expect(() => applyDiscount(100, -5)).toThrow(RangeError);
  });
});

describe('removeItem', () => {
  it('видаляє наявний товар за id', () => {
    const cart = [
      { id: 1, price: 10, qty: 1 },
      { id: 2, price: 20, qty: 1 },
    ];
    expect(removeItem(cart, 1)).toEqual([{ id: 2, price: 20, qty: 1 }]);
  });

  it('повертає копію кошика без змін, якщо id відсутній', () => {
    const cart = [{ id: 1, price: 10, qty: 1 }];
    expect(removeItem(cart, 999)).toEqual([{ id: 1, price: 10, qty: 1 }]);
  });

  it('не змінює вихідний масив кошика', () => {
    const cart = [
      { id: 1, price: 10, qty: 1 },
      { id: 2, price: 20, qty: 1 },
    ];
    removeItem(cart, 1);
    expect(cart).toHaveLength(2);
  });
});