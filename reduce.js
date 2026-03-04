const carrinho = [
  { productName: "Xiaomi", priceUnit: 3299, amount: 5 }, //16495
  { productName: "Samsung", priceUnit: 4199, amount: 4 }, //16796
  { productName: "iPhone", priceUnit: 7399, amount: 2 }, //14798
  { productName: "Poco", priceUnit: 959, amount: 6 }, //5754
  { productName: "Redmi", priceUnit: 1789, amount: 2 }, //3578
  { productName: "Honor", priceUnit: 2099, amount: 3 }, //6297
];

const subtotal = carrinho.reduce((total, price) => {
  return total + price.priceUnit * price.amount;
}, 0);

console.log(subtotal);
