import { Product } from "./models/product.js";
import { getProduct } from "./services/apiService.js";
async function main(){
const productArr= await getProduct();
for(const productob of productArr){
const dummyProduct=new Product(
    productob.id,
    productob.title,
    productob.description,
    productob.category,
    productob.price,
    productob.discountPercentage

)
console.log(dummyProduct.displayDetails());
console.log(dummyProduct.getPriceWithDiscount());
}
}

main();