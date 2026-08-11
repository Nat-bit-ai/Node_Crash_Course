const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Product = require('./models/product-model.js');



app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded request bodies


const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello, World! suii');
});

app.post('/api/products', async (req, res) => {
    try{
        const product = await Product.create(req.body);
        res.status(201).json(product); 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();  
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findById(id);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/products/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/products/:id', async (req,res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);
        if(!product){
            return res.status(404).json({error: 'Product not found'});
        }   
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
})

mongoose.connect('mongodb://nathy:226600@ac-60lw9o5-shard-00-00.q3la7kf.mongodb.net:27017,ac-60lw9o5-shard-00-01.q3la7kf.mongodb.net:27017,ac-60lw9o5-shard-00-02.q3la7kf.mongodb.net:27017/?ssl=true&replicaSet=atlas-10yzl5-shard-0&authSource=admin&appName=Cluster0')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err.message);
  });