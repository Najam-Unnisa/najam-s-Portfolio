const fetchbtn = document.querySelector("#fetchBtn");
fetchbtn.addEventListener("click", async function fetchData() {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    const productList = document.querySelector("#productList");
    const templateCard = document.querySelector("#templateCard");
    productList.innerHTML = ""; // Clear previous products


    const cardElements = data.products.forEach((product) => {
      const card = templateCard.cloneNode(true);
        card.removeAttribute("id"); // Remove id to avoid duplicates
         card.style.display = ""; //make the card visible
         
      card.querySelector("img").src = product.thumbnail;
      card.querySelector("img").alt = product.title;
      card.querySelector("#product-title").textContent = product.title;
      card.querySelector("#product-price").textContent = `$${product.price}`;
      card.querySelector("#product-desc").textContent = product.description;
      card.querySelector("button").addEventListener("click", () => {
        alert(`Added ${product.title} to cart`);
      });
        productList.appendChild(card);
    });

   

    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
});
