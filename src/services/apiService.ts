export async function getProduct() {
  const url = "https://dummyjson.com/products?limit=3";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Something went wrong while fetching api");
    }
    const data = await response.json();
    // console.log(data.products);
    return data.products;
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error: ", error.message);
    } else {
      console.log("Unknown Error");
    }
  }
}

getProduct();

// const url='https://dummyjson.com/products?limit=3'
// fetch(url).then(response=>{
//     if(!response.ok){
//         throw new Error("Something went wrong while connecting the api")
//     }
//     return response.json()
// })
// .then(data=>{
//     console.log(data);
// })
// .catch(error=>{
//     console.error("Error: ", error.message)
// })
