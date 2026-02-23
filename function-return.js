const cart = [10, 244, 99, 2, 20, 33, 250];
const discountValue = (sum(cart) - sum(discount(cart))).toFixed(2);

function discount(cart) {
  let newCart = [];

  cart.forEach((element, index) => {
    if (element > 30) {
      const priceChecked = element - element * (10 / 100);
      newCart[index] = priceChecked;
    } else {
      newCart[index] = cart[index];
    }
  });
  return newCart;
}

function sum(cart) {
  let total = 0;

  for (price of cart) {
    total += price;
  }

  return total;
}

function checkout() {
  let total = 0;

  for (price of discount(cart)) {
    total += price;
  }

  return total;
}

console.log(`Valor total: ${sum(cart)}`);
console.log(`Desconto aplicado: ${discountValue}`);
console.log(`Total à pagar: ${checkout()}`);
