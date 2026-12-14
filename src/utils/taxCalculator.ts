import { Product } from "../models/product.js";
// function to calculate tax amount
export function calculateTax(product: Product): number {
  if (!product.category.includes("groceries")) {
    const taxAmount = (product.price * 4.75) / 100;
    return taxAmount;
  } else {
    return (product.price * 3) / 100;
  }
}
