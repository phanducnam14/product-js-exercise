// =======================
// CÂU 1: Constructor Product
// =======================
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// =======================
// CÂU 2: Khởi tạo mảng products
// =======================
const products = [
  new Product(1, "Laptop Dell", 1200, 5, "Electronics", true),
  new Product(2, "Wireless Mouse", 25, 20, "Accessories", true),
  new Product(3, "Keyboard", 45, 0, "Accessories", false),
  new Product(4, "Monitor", 300, 7, "Electronics", true),
  new Product(5, "USB Cable", 10, 50, "Accessories", true)
];

// =======================
// CÂU 3: Mảng mới chỉ chứa name và price
// =======================
const nameAndPrice = products.map(p => ({
  name: p.name,
  price: p.price
}));
console.log("Câu 3:", nameAndPrice);

// =======================
// CÂU 4: Lọc sản phẩm còn hàng (quantity > 0)
// =======================
const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStockProducts);

// =======================
// CÂU 5: Có ít nhất 1 sản phẩm giá > 30?
// =======================
const hasPriceOver30 = products.some(p => p.price > 30);
console.log("Câu 5:", hasPriceOver30);

// =======================
// CÂU 6: Tất cả sản phẩm Accessories có đang bán?
// =======================
const accessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);
console.log("Câu 6:", accessoriesAvailable);

// =======================
// CÂU 7: Tổng giá trị kho hàng
// =======================
const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);
console.log("Câu 7: Tổng giá trị kho =", totalInventoryValue);

// =======================
// CÂU 8: for...of duyệt mảng
// =======================
console.log("Câu 8:");
for (const product of products) {
  console.log(
    `Tên: ${product.name} | Danh mục: ${product.category} | Trạng thái: ${
      product.isAvailable ? "Đang bán" : "Ngừng bán"
    }`
  );
}

// =======================
// CÂU 9: for...in in thuộc tính & giá trị
// =======================
console.log("Câu 9:");
for (const key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}

// =======================
// CÂU 10: Tên sản phẩm đang bán và còn hàng
// =======================
const sellingAndInStock = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);

console.log("Câu 10:", sellingAndInStock);
