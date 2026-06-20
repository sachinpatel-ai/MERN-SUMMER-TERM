const cart = [
  { productId: 101, name: 'Laptop', price: 55000, quantity: 1, category: 'Electronics' },
  { productId: 102, name: 'Mouse', price: 700, quantity: 2, category: 'Accessories' },
  { productId: 103, name: 'Keyboard', price: 1500, quantity: 1, category: 'Accessories' },
  { productId: 104, name: 'Monitor', price: 12000, quantity: 0, category: 'Electronics' },
  { productId: 105, name: 'USB Cable', price: 300, quantity: 3, category: 'Accessories' },
  { productId: 106, name: 'Office Chair', price: 6500, quantity: 1, category: 'Furniture' }
];

// Remove products with quantity 0
const availableProducts = cart.filter(item => item.quantity > 0);

// Product Details
const billItems = availableProducts.map(item => ({
  name: item.name,
  quantity: item.quantity,
  price: item.price,
  itemTotal: item.price * item.quantity,
  category: item.category
}));

// Subtotal
const subtotal = billItems.reduce(
  (sum, item) => sum + item.itemTotal,
  0
);

// Discount
const discount = subtotal > 50000 ? subtotal * 0.10 : 0;

// Amount after discount
const afterDiscount = subtotal - discount;

// GST
const gst = afterDiscount * 0.18;

// Final Amount
const finalAmount = afterDiscount + gst;

// Category Wise Total
const categoryWiseTotal = billItems.reduce((acc, item) => {
  acc[item.category] =
    (acc[item.category] || 0) + item.itemTotal;
  return acc;
}, {});

console.log("===== AVAILABLE PRODUCTS =====");

billItems.forEach(item => {
  console.log(
    `${item.name} | Qty: ${item.quantity} | Price: ₹${item.price} | Total: ₹${item.itemTotal}`
  );
});

console.log("\n===== BILL SUMMARY =====");
console.log(`Subtotal: ₹${subtotal}`);
console.log(`Discount: ₹${discount}`);
console.log(`GST (18%): ₹${gst.toFixed(2)}`);
console.log(`Final Payable Amount: ₹${finalAmount.toFixed(2)}`);

console.log("\n===== CATEGORY WISE TOTAL =====");
console.log(categoryWiseTotal);