import { Product } from "../models/product.js";
export function calculateDiscount(product: Product): number {
  const discountedAmount = (product.price * product.discountPercentage) / 100;
  return discountedAmount;
}
