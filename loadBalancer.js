import crypto from 'crypto';

class ConsistentHashing {
    constructor() {
        this.replicas = 3; // 3 virtual nodes per real node
        this.ring = {};
        this.keys = [];
        this.nodes = [];
    }

    addNode(node) {
        this.nodes.push(node);

        // Add virtual nodes
        for (let i = 0; i < this.replicas; i++) {
            const key = this.generateHash(node + ":" + i);
            this.ring[key] = node;
            this.keys.push(key);
        }

        // Keep keys sorted
        this.keys.sort();
    }

    removeNode(node) {
        // Remove from nodes list
        this.nodes = this.nodes.filter(n => n !== node);

        // Remove virtual nodes from ring and keys
        const keysToRemove = [];
        for (const key in this.ring) {
            if (this.ring[key] === node) {
                delete this.ring[key];
                keysToRemove.push(key);
            }
        }
        this.keys = this.keys.filter(k => !keysToRemove.includes(k));
    }

    getNode(ip) {
        if (this.keys.length === 0) return null;

        const hash = this.generateHash(ip);

        // Simple linear search to find the correct node
        for (let i = 0; i < this.keys.length; i++) {
            if (this.keys[i] >= hash) {
                return this.ring[this.keys[i]];
            }
        }

        // If not found, wrap around to the first node
        return this.ring[this.keys[0]];
    }

    generateHash(str) {
        // Simple MD5 hash
        return crypto.createHash('md5').update(str).digest('hex');
    }
}

export default ConsistentHashing;
