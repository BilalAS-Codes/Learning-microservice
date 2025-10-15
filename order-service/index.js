const express = require('express');
const app = express();
const PORT = 3003;

app.use(express.json());

let orders = [
  { id: 1, userId: 1, productId: 1, quantity: 1, status: 'completed' },
  { id: 2, userId: 2, productId: 2, quantity: 2, status: 'pending' }
];

app.get('/', (req, res) => {
  res.json({ 
    message: 'Order Service is running!',
    service: 'order-service'
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Order Service',
    timestamp: new Date().toISOString()
  });
});

app.get('/orders', (req, res) => {
  res.json(orders);
});

app.get('/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

app.post('/orders', (req, res) => {
  const newOrder = {
    id: orders.length + 1,
    status: 'pending',
    ...req.body
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Order Service running on http://0.0.0.0:${PORT}`);
});