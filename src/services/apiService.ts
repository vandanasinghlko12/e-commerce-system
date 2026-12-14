// Fetching data from DummyAPI by using async/await

export async function getProduct() {
  const url = "https://dummyjson.com/products?limit=3";
  try {
    const response = await fetch(url); // Sends an API request and waits for the response.
    if (!response.ok) {
      throw new Error("Something went wrong while fetching api"); // Handles unsuccessful HTTP responses.
    }
    const data = await response.json(); // Converts the API response into JSON format.
    // console.log(data.products);
    return data.products; // Returns the product array.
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
