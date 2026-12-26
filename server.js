const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// so we can read JSON from the request body
app.use(express.json());

// in-memory storage (everything resets when the server restarts)
let products = [
  { id: 1, name: 'Notebook', price: 500, description: 'A5 notebook' },
  { id: 2, name: 'Pen', price: 150, description: 'Blue ink pen' }
];
let nextId = 3;

app.get('/', (req, res) => {
  res.send('Product API is running');
});

// create a product
app.post('/products', (req, res) => {
  const { name, price, description } = req.body || {};

  // name and price are a must, description is optional
  if (!name || price === undefined) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({ message: 'Price must be a positive number' });
  }

  const product = {
    id: nextId++,
    name,
    price,
    description: description || ''
  };

  products.push(product);
  res.status(201).json(product);
});

// get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// get one product by id
app.get('/products/:id', (req, res) => {
  // params come in as strings, so convert to number first
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
});

// update a product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const { name, price, description } = req.body || {};

  if (price !== undefined && (typeof price !== 'number' || price < 0)) {
    return res.status(400).json({ message: 'Price must be a positive number' });
  }

  // only change the fields that were sent
  if (name) product.name = name;
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;

  res.json(product);
});

// delete a product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products.splice(index, 1);
  res.json({ message: 'Product deleted' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
