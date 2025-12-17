import ConsistentHashing from './loadBalancer.js';

const lb = new ConsistentHashing();

// Add nodes
lb.addNode("Node-A");
lb.addNode("Node-B");
lb.addNode("Node-C");

function getRandomIP() {
    return Math.floor(Math.random() * 255) + "." +
        Math.floor(Math.random() * 255) + "." +
        Math.floor(Math.random() * 255) + "." +
        Math.floor(Math.random() * 255);
}

// Simulate some requests
console.log("--- Routing Requests ---");
for (let i = 0; i < 5; i++) {
    const ip = getRandomIP();
    const node = lb.getNode(ip);
    console.log(`IP: ${ip} -> ${node}`);
}

console.log("\n--- Testing Persistence (Same IP) ---");
const myIP = "192.168.1.100";
console.log(`IP: ${myIP} -> ${lb.getNode(myIP)}`);
console.log(`IP: ${myIP} -> ${lb.getNode(myIP)}`);

console.log("\n--- Removing Node-A ---");
lb.removeNode("Node-A");
console.log(`IP: ${myIP} -> ${lb.getNode(myIP)}`);
