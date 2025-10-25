const form = document.getElementById("search-form");
const input = document.getElementById("product-name");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (!query) return;

  resultDiv.innerHTML = `<p>🔍 Searching for "${query}"...</p>`;

  try {
    const response = await fetch(`/api/product/${query}`);
    if (!response.ok) {
      resultDiv.innerHTML = `<p>❌ Product not found!</p>`;
      return;
    }

    const product = await response.json();
    resultDiv.innerHTML = `
      <div class="product-card">
        <h2>${product.title}</h2>
        <img src="${product.thumbnail}" alt="${product.title}" class="product-img">
        <p><strong>Price:</strong> $${product.price}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Brand:</strong> ${product.brand || "N/A"}</p>
        <p><strong>Description:</strong> ${product.description}</p>
        <p><strong>Rating:</strong> ⭐ ${product.rating}</p>
      </div>
    `;
  } catch (error) {
    console.error("Error fetching product:", error);
    resultDiv.innerHTML = `<p>⚠️ Error fetching product data. Please try again later.</p>`;
  }
});
