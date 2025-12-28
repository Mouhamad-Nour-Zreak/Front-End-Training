const products = [
  { name: 'Laptop', price: 1200, category: 'Electronics' },
  { name: 'Phone', price: 800, category: 'Electronics' },
  { name: 'T-shirt', price: 20, category: 'Clothing' },
  { name: 'Shoes', price: 50, category: 'Clothing' },
]
// Task 1 : Show All Products : Write a function that takes an array of products in JSON format and displays each product's name and price. The products should include properties like name, price, and category.

function allProducts() {
  products.forEach(product => {
    console.log(`name: ${product.name}, price: ${product.price}`);
  });
}
console.log("===========================================================");
console.log("Task 1 : Show All Products :");
allProducts();
console.log("===========================================================");

// Example : console.log(allProducts());
// Output :
// name: Laptop, price: 1200 , category: Electronics
// name: Phone, price: 800 , category: Electronics
// name: T-shirt, price: 20 , category: Clothing
// name: Shoes, price: 50 , category: Clothing

// =======================================================================
// Task 2 : Show Products by Category : Write a function that takes a category name as input.Display all products that belong to the given category. If no products are found in the category, display "No products found in this category."

function filterProductsByCategory(category) {
  const filteredProducts = products.filter(product => product.category === category);
  if (filteredProducts.length > 0) {
    filteredProducts.forEach(product => {
      console.log(`name: ${product.name}, price: ${product.price}`);
    });
  } else {
    console.log("No products found in this category.");
  }
}

console.log('===========================================================');
console.log("Task 2 : Show Products by Category Electronics :");
filterProductsByCategory("Electronics");
console.log("===========================================================");

// Example : console.log(filterProductsByCategory("Electronics"));
// Output :
// name: Phone, price: 800
// name: Laptop, price: 1200

// =======================================================================
// Task 3: Add a New Product : Write a function that takes a name, price, and category as input and adds a new product to the products array"

function addProduct(name, price, category) {
  products.push({ name, price, category });
}

console.log("===========================================================");
console.log("Task 3: Add a New Product ");
addProduct("Tablet", 600, "Electronics");
allProducts();
console.log("===========================================================");

// addProduct("Tablet", 600, "Electronics")
// console.log(products) ( Add the new product to the products array)

// =======================================================================
//Task 4:  Sum of Even Numbers: Problem: Write a function that uses reduce to calculate the sum of only even numbers in an array of numbers.

function sumEvenNumbers(arr) {
  return arr.reduce((sum, num) => {
    if (num % 2 === 0) {
      return sum + num;
    }
    return sum;
  }, 0);
}

console.log("===========================================================");
console.log("Task 4: Sum of Even Numbers [1 , 2, 3, 4, 5, 6] :");
console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log("===========================================================");


// Ex: console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6]));
// Output : 12

// ===========================================================================
// Task 5: Find the Common Values Between Two Arrays
// Write a function that finds the common elements between two arrays.
// Example:

function findIntersection(arr1, arr2) {
  return arr1.filter(element => arr2.includes(element));
}

console.log("===========================================================");
console.log("Task 5: Find the Common Values Between Two Arrays [1, 2, 3] , [2, 3, 4] :");
console.log(findIntersection([1, 2, 3], [2, 3, 4]));
console.log("===========================================================");


// Ex : console.log(findIntersection([1, 2, 3], [2, 3, 4]));
// Output  : [2,3]

// =======================================================================
// Task 6: Calculate the Difference Between Two Arrays
// Write a function that returns the elements present in one array but not in the other.

function arrayDifference(arr1, arr2) {
  return arr1.filter(element => !arr2.includes(element));
}
console.log("===========================================================");
console.log("Task 6: Calculate the Difference Between Two Arrays [1, 2, 3, 4] , [3, 4, 5, 6] :");
console.log(arrayDifference([1, 2, 3, 4], [3, 4, 5, 6]));
console.log("===========================================================");

// console.log(arrayDifference([1, 2, 3, 4], [3, 4, 5, 6]));
// Output  : [1,2]

// =======================================================================
// Task 7: Find Missing Letters in a String:
// Problem: Write a function that takes a string containing some letters missing from the alphabet and returns the missing letters.

function findMissingLetters(str) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const inputLetters = new Set(str.toLowerCase().split(''));
  let missingLetters = "";

  for (const char of alphabet) {
    if (!inputLetters.has(char)) {
      missingLetters += char;
    }
  }
  return missingLetters;
}
console.log("===========================================================");
console.log("Task 7: Find Missing Letters in a String thequikbrownfxjsvlazydg :");
console.log(findMissingLetters("thequikbrownfxjsvlazydg"));
console.log("===========================================================");

// Ex : console.log(findMissingLetters("thequikbrownfxjsvlazydg"));
// Output: 'cmp'

// =======================================================================
// Task 8: Split Text Based on Word Lengths
// Write a function that divides text into two groups: words that are shorter than or equal to a specified length, and words that are longer than this length.

function splitByLength(arr, length) {
  const shorterOrEqual = [];
  const longer = [];

  arr.forEach(word => {
    if (word.length <= length) {
      shorterOrEqual.push(word);
    } else {
      longer.push(word);
    }
  });

  return { short: shorterOrEqual, long: longer };
}

console.log("===========================================================");
console.log("Task 8: Split Text Based on Word Lengths [\"short\", \"medium\", \"verylong\", \"tiny\"] , 5 :");
console.log(splitByLength(["short", "medium", "verylong", "tiny"], 5));
console.log("===========================================================");

// Ex: console.log(splitByLength(["short", "medium", "verylong", "tiny"], 5));
// Output : { short: ['short', 'tiny'], long: ['medium', 'verylong'] }