//Product class to represent product information
export class Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;

  // Constructor initializes the product properties
  constructor(
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    discountPercentage: number,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.category = category;
    this.price = price;
    this.discountPercentage = discountPercentage;
  }

  // Returns product title, price, and category
  displayDetails(): string {
    return `title is ${this.title} and price is ${this.price} and category is ${this.category}  `;
  }

  // Calculates and returns the product price after applying the discount
  getPriceWithDiscount(): string {
    const discount = (this.price * this.discountPercentage) / 100;
    const discountedPrice = this.price - discount;
    return `After discount price is $ ${discountedPrice}`;
  }
}

//  const product= new Product(1,"Essence Mascara Lash Princess",`The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve
//  dramaticlashe with this long-lasting and cruelty-free formula.`,'beauty', 9.99, 10.48);
//  console.log(product.getPriceWithDiscount());

// console.log(product.displayDetails());
