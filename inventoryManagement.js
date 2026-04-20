// Task 2: Create the products array
let products = ["Laptop", "Phone", "Headphones", "Monitor"];

// Task 3: Log the first product
function logFirstProduct() {
    console.log(products[0]);
}
logFirstProduct();

// Task 4: Add a new product (takes product name as argument)
function addProduct(productName) {
    products.push(productName);
}
addProduct("Wireless Mouse");
console.log(products);

// Task 5: Update a product (takes index and new name as arguments)
function updateProductName(index, newName) {
    products.splice(index, 1, newName);
}
updateProductName(2, "Airpods");
console.log(products);

// Task 6: Remove the last product
function removeLastProduct() {
    products.pop();
}
removeLastProduct();
console.log(products);

// Export the necessary parts for testing
module.exports = {
  logFirstProduct: typeof logFirstProduct !== 'undefined' ? logFirstProduct : undefined,
  addProduct: typeof addProduct !== 'undefined' ? addProduct : undefined,
  updateProductName: typeof updateProductName !== 'undefined' ? updateProductName : undefined,
  removeLastProduct: typeof removeLastProduct !== 'undefined' ? removeLastProduct : undefined,
  products
};
