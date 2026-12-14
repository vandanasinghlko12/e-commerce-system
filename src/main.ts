import { Product } from "./models/product.js";
import { getProduct } from "./services/apiService.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { NetworkError } from "./utils/errorHandler.js";

async function main() {
  try {
    const productArr = await getProduct();
    for (const productob of productArr) {
      const dummyProduct = new Product(
        productob.id,
        productob.title,
        productob.description,
        productob.category,
        productob.price,
        productob.discountPercentage,
      );
      console.log(dummyProduct.displayDetails());
      console.log(dummyProduct.getPriceWithDiscount());
      console.log(
        `Discounted amount is $ ${calculateDiscount(dummyProduct).toFixed(2)}`,
      );
      console.log(`Tax Amount is $ ${calculateTax(dummyProduct).toFixed(2)}`);
    }
  } catch (error) {
    if (error instanceof NetworkError) {
      console.log("Network issue: ", error.message);
    } else if (error instanceof Error) {
      console.log("Error: ", error.message);
    } else {
      console.log("unknown Error");
    }
  }
}

main();
