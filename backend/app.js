const express = require("express");
const app = express();
const cors =require("cors")
app.use(cors())
let products = [
  { "id": 1, "name": "Soap", "category": "Bathroom ware", "price": 50 },
  { "id": 2, "name": "Cycle", "category": "Fitness", "price": 10000 },
  { "id": 3, "name": "Pen", "category": "School", "price": 50 },
  { "id": 4, "name": "Pencil", "category": "School", "price": 5 }
];

app.use(express.json());

app.get("/products", (req, res) => {
  res.json(products)
});
app.get(`/products/:id`, (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  
  res.json(product);
});
app.post("/products",(req,res)=>{
    products.push(req.body)
    res.status(201).json({
    message: "Product added successfully!",
    product: req.body
  });
})
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const updatedData = req.body;
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }
  products[index] = { ...products[index], ...updatedData };
  res.json({
    message: "Product updated successfully",
    product: products[index]
  });
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
