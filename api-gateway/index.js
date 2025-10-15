// Import required libraries
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();
const PORT = 3000;

// Enable JSON parsing for request bodies
app.use(express.json());

// Route: Forward all /users requests to user-service
app.use('/users', createProxyMiddleware({
  target: 'http://user-service:3001',  // Send to user-service container
  changeOrigin: true,                  // Change the 'Origin' header to target URL
  pathRewrite: {
    '^/users': '/users',              // Keep the /users path as is
  },
}));

// Route: Forward all /products requests to product-service
app.use('/products', createProxyMiddleware({
  target: 'http://product-service:3002',  // Send to product-service container
  changeOrigin: true,
  pathRewrite: {
    '^/products': '/products',          // Keep the /products path as is
  },
}));

// Route: Forward all /orders requests to order-service
app.use('/orders', createProxyMiddleware({
  target: 'http://order-service:3003',   // Send to order-service container
  changeOrigin: true,
  pathRewrite: {
    '^/orders': '/orders',              // Keep the /orders path as is
  },
}));

// Health check that shows which instance is responding
let requestCount = 0;
app.get('/', (req, res) => {
  requestCount++;
  res.json({ 
    message: 'API Gateway is running!',
    instance: `gateway-${(requestCount % 3) + 1}`,  // Cycles through gateway-1, gateway-2, gateway-3
    requestNumber: requestCount
  });
});

// Simple health endpoint for load balancer checks
app.get('/health', (req, res) => {
  res.json({ 
    status: 'API Gateway is healthy',
    timestamp: new Date().toISOString()
  });
});

// Start the server, listening on all network interfaces
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Gateway running on port ${PORT}`);
});