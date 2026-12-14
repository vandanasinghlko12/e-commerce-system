import { Product } from "../models/product.js";
// function to calculate Discount Amount
export function calculateDiscount(product: Product): number {
  const discountedAmount = (product.price * product.discountPercentage) / 100;
  return discountedAmount;
}
