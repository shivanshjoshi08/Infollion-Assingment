# Load Balancer Assignment

This project implements a simple **Load Balancer** using **Consistent Hashing** in Node.js.
It routes incoming requests based on their IP address to ensuring that the same IP always reaches the same server node (Persistence).

## Features
-   **Consistent Hashing**: Routes requests uniformly.
-   **IP Persistence**: The same IP is always routed to the same node.
-   **Dynamic Nodes**: Supports adding and removing nodes at runtime.
-   **Simple & Clean**: In-memory implementation without complex dependencies.

## Files
-   `loadBalancer.js`: Core logic for Consistent Hashing.
-   `server.js`: Express API server for checking routes and managing nodes.
-   `index.js`: Simulation script to demonstrate the logic in console.

## Setup & Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Console Simulation**:
    ```bash
    node index.js
    ```
    *Runs a script that generates random IPs and shows how they are routed.*

3.  **Run API Server**:
    ```bash
    node server.js
    ```
    *Starts the server at `http://localhost:3000`.*

## API Endpoints

### 1. Route a Request
**GET** `/route?ip=1.2.3.4`
-   Returns the assigned node for the given IP.

### 2. Add a Node
**POST** `/add`
-   Body: `{ "name": "Node-D" }`
-   Adds a new server node to the ring.

### 3. Remove a Node
**POST** `/remove`
-   Body: `{ "name": "Node-A" }`
-   Removes a server node from the ring.
