export function addItem(cart, item) {
  const found = cart.find(i => i.id === item.id);
  if (found) return cart.map(i => (i.id === item.id ? { ...i, qty: i.qty + item.qty } : i));
  return [...cart, { ...item }];
}

export function total(cart) {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function applyDiscount(amount, percent) {
  if (percent < 0 || percent > 100) throw new RangeError('percent must be 0..100');
  return Math.round(amount * (100 - percent)) / 100;
}

export function removeItem(cart, id) {
  return cart.filter(i => i.id !== id);
}