open docker desktop then run the below command
run command : docker compose up --build



 🚀 How Docker Compose Executes a Microservices Architecture

This document explains step-by-step what happens when you run:

```
docker compose up --build
```

We’ll go through how Docker Compose reads configurations, how containers start, and how traffic flows through NGINX → API Gateway → Microservices.

---

 🧩 Step 1: Docker Compose Initialization

When you run `docker compose up --build`, Docker Compose:

1. Reads the `docker-compose.yml` file.
2. Parses all service definitions (like `nginx-lb`, `api-gateway-1`, `user-service`, etc.).
3. Looks for `build` contexts — for example:

   ```yaml
   nginx-lb:
     build: ./nginx
   ```

   means Docker Compose looks inside the `./nginx` directory for a Dockerfile.  
   It then builds a Docker image for the NGINX load balancer from that folder.

4. It repeats the same for:
   - `./api-gateway`
   - `./user-service`
   - `./product-service`
   - `./order-service`

Each of these folders should contain their own Dockerfile with the app code and dependencies.

---

 ⚙️ Step 2: Building Docker Images

Inside each folder (like `./nginx`, `./api-gateway`, etc.), Docker Compose:

- Finds the `Dockerfile`.
- Executes each instruction (FROM, COPY, RUN, EXPOSE, etc.) to build an image.
- Tags the image with a local name (like `project_nginx-lb`).
- Stores them temporarily in Docker’s local image storage.

For example:

```bash
 Example build log
=> [nginx-lb] Building Docker image from ./nginx
=> [api-gateway-1] Building image from ./api-gateway
```

---

 🧠 Step 3: Creating the Network

The line:

```yaml
networks:
  microservices-network:
    driver: bridge
```

tells Docker to create a private virtual bridge network named `microservices-network`.

Every service connected to this network can talk to each other by service name.

For example:
- The NGINX container can reach the API Gateway by `api-gateway-1:3000`
- The API Gateway can reach the User Service by `user-service:3001`

This makes inter-service communication automatic.

---

 🧱 Step 4: Starting Containers in Order

Docker Compose looks at the `depends_on` configuration.

```yaml
nginx-lb:
  depends_on:
    - api-gateway-1
    - api-gateway-2
    - api-gateway-3
```

This means Docker will start the 3 API Gateway containers first, then the NGINX load balancer.

 Order of Startup:
1. `user-service`
2. `product-service`
3. `order-service`
4. `api-gateway-1`, `api-gateway-2`, `api-gateway-3`
5. `nginx-lb` (after gateways are ready)

---

 🌐 Step 5: NGINX Configuration and Load Balancing

After NGINX starts, it loads the `nginx.conf` file from the `./nginx` directory.

 Inside `nginx.conf`

```nginx
upstream api_gateway {
    server api-gateway-1:3000;
    server api-gateway-2:3000;
    server api-gateway-3:3000;
}
```

Here’s what happens:

- NGINX creates a load-balancing pool named `api_gateway`.
- It knows about the 3 gateway containers running on port 3000.
- It uses round-robin by default — meaning it sends each new request to the next available gateway in order.

---

 📦 Step 6: Traffic Flow

When you open your browser and visit `http://localhost`, here’s what happens internally:

1. NGINX (Load Balancer) listens on port 80 (as defined in the `ports` section).
2. It receives your HTTP request (like `/users`).
3. NGINX forwards it to one of the API Gateways:
   - `api-gateway-1:3000`
   - `api-gateway-2:3000`
   - or `api-gateway-3:3000`
4. The API Gateway analyzes the request route:
   - `/users` → forwards to `user-service:3001`
   - `/products` → forwards to `product-service:3002`
   - `/orders` → forwards to `order-service:3003`
5. The respective microservice processes the request and returns data.
6. The response travels back in reverse: `microservice → gateway → nginx → browser`.

---

 🧪 Step 7: Health Checks and Debugging

The `nginx.conf` file includes a health endpoint:

```nginx
location /lb-health {
    return 200 "Load Balancer OK
";
}
```

You can test it by visiting:

```
http://localhost/lb-health
```

If it returns `Load Balancer OK`, then NGINX is running and communicating properly.

---

 🧰 Summary of Flow

| Step | Component | Description |
|------|------------|-------------|
| 1 | Docker Compose | Reads config, starts builds |
| 2 | Build Contexts | Looks for Dockerfiles in subfolders |
| 3 | Networks | Creates isolated bridge network |
| 4 | Service Startup | Starts containers in dependency order |
| 5 | NGINX | Distributes load among API gateways |
| 6 | API Gateway | Routes traffic to correct microservice |
| 7 | Microservices | Handle specific business logic (User, Product, Order) |

---

 ✅ End Result

When everything runs successfully:

- You can access the entire system at http://localhost for api gateway and http://localhost:3001 , 3002 , 3003 for respective services.
- NGINX load-balances traffic
- API Gateway intelligently routes requests
- Each microservice works independently yet communicates seamlessly

---

This architecture allows for scalability, fault isolation, and modular development — perfect for modern distributed applications.
