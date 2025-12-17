# Load Balancer Project

This is a simple Load Balancer using **Consistent Hashing** to route requests.
It ensures that the same IP address always goes to the same server node.

## How to Run

1.  **Install**:
    ```bash
    npm install
    ```

2.  **Run Simulation**:
    ```bash
    node index.js
    ```

3.  **Run Server**:
    ```bash
    node server.js
    ```

## Endpoints

*   `GET /route?ip=1.2.3.4`: Get the node for this IP.
*   `POST /add`: Add a node (`{ "name": "Node-D" }`).
*   `POST /remove`: Remove a node (`{ "name": "Node-A" }`).
