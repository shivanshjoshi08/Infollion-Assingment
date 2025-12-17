import express from 'express';
import ConsistentHashing from './loadBalancer.js';

const app = express();
const port = 3000;

app.use(express.json());

const lb = new ConsistentHashing();

// Add some initial nodes
lb.addNode("Node-A");
lb.addNode("Node-B");
lb.addNode("Node-C");

// Endpoint to route an IP
app.get('/route', (req, res) => {
    const ip = req.query.ip;

    if (!ip) {
        return res.send("Please provide an IP address: /route?ip=1.2.3.4");
    }

    const node = lb.getNode(ip);
    console.log(`IP: ${ip} -> Sent to: ${node}`);

    res.json({ ip: ip, node: node });
});

// Endpoint to add a node
app.post('/add', (req, res) => {
    const name = req.body.name;
    lb.addNode(name);
    res.send(`Added node: ${name}`);
});

// Endpoint to remove a node
app.post('/remove', (req, res) => {
    const name = req.body.name;
    lb.removeNode(name);
    res.send(`Removed node: ${name}`);
});

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});
