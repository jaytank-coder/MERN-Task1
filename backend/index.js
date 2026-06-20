require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Product = require("./Product");

const app = express();
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));
app.use(cors());
app.use(express.json());

app.get("/",(req,res) => {
    res.send("Backend is Running");
});

app.get("/api/products", async (req, res) =>{
    try{
        const products = await  Product.find();
        res.json(products);
    } catch (err){
        console.loh("GET ERROR:",err);
        res.status(500).json({ error:
       err.message  });
    }
});
app.get("/add-products", async (req, res) => {
  try {
    await Product.insertMany([
      { name: "Laptop", price: 50000 },
      { name: "Mouse", price: 500 },
      { name: "Keyboard", price: 1000 }
    ]);
    res.send("Product Added");
} catch (err){
    res.status(500).send(err.message);
}
});

    app.post("/api/products", async (req, res)=> {
        console.log(req.body);
    try{
        const product = new Product ({
            name: req.body.name,
            price: req.body.price,
        });
        await product.save();
        res.status(201).json(product);
    } catch (err){ 
        res.status(500).json({error: 
            err.message });
    }
});

app.put("/api/products/:id", async (req,res) => {
    try{
        const product = await
        Product.findByIdAndUpdate(
            req.params.id,
            {
                name:req.body.name,
                price:req.body.price,
            },
            { new: true }
        );
        res.json(product);
    }catch(err) {
        res.status(500).json({error: err.message});
    }
});


app.delete("/api/products/:id", async (req,res) => {
    try{
        await 
        Product.findByIdAndDelete(req.params.id);
        res.json({ message:"Product Deleted"});
    } catch(err) {
        res.status(500).json({error:
            err.message });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});