const express = require("express");
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const PORT = 3000;

// Serve frontend files
app.use(express.static(__dirname));

// API route — fetch product data from DummyJSON
app.get("/api/product/:name", async (req, res) => {
  const productName = req.params.name;

  try {
    const response = await fetch(`https://dummyjson.com/products/search?q=${productName}`);
    const data = await response.json();

    if (!data.products || data.products.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(data.products[0]); // return first product
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Failed to fetch product data" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
