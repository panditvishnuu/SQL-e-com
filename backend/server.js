const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Get all products
app.get('/products', (req, res) => {
    db.query('SELECT * FROM products', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Add product
app.post('/products', (req, res) => {
    const { name, price, quantity } = req.body;
    db.query('INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)', 
    [name, price, quantity], (err, result) => {
        if (err) throw err;
        res.json({ message: 'Product added', id: result.insertId });
    });
});

// Update product
app.put('/products/:id', (req, res) => {
    const { id } = req.params;
    const { name, price, quantity } = req.body;
    db.query('UPDATE products SET name=?, price=?, quantity=? WHERE id=?', 
    [name, price, quantity, id], (err) => {
        if (err) throw err;
        res.json({ message: 'Product updated' });
    });
});

// Delete product
app.delete('/products/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM products WHERE id=?', [id], (err) => {
        if (err) throw err;
        res.json({ message: 'Product deleted' });
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));
