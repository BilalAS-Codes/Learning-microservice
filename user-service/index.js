const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

// Make sure routes start with /users
app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  res.json(user || { error: 'User not found' });
});

app.get('/', (req, res) => {
  res.json({ message: 'User Service is running!' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'User Service OK' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`User Service running on port ${PORT}`);
});