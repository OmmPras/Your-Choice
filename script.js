fetch("php/fetch_products.php")
  .then(res => res.json())
  .then(data => {
    let container = document.getElementById("product-list");
    data.forEach(p => {
      let div = document.createElement("div");
      div.classList.add("product");
      div.innerHTML = `
        <img src="${p.image}" width="150">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      `;
      container.appendChild(div);
    });
  });

function addToCart(id){
  alert("Product " + id + " added to cart!");
}
