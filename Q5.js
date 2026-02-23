const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose
    .connect("mongodb://localhost:27017/productDB")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log("MongoDB connection error:", err));

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    description: { type: String },
});

const Product = mongoose.model("Product", productSchema);

app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.post("/products", async (req, res) => {
    try {
        const { name, price, category, description } = req.body;
        const product = new Product({ name, price, category, description });
        const savedProduct = await product.save();
        res.status(201).json({
            message: "Product saved successfully",
            product: savedProduct,
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.put("/products/:id", async (req, res) => {
    try {
        const { name, price, category, description } = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { name, price, category, description },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({
            message: "Product updated successfully",
            product: updatedProduct,
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.delete("/products/:id", async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({
            message: "Product deleted successfully",
            product: deletedProduct,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Product CRUD API is running on http://localhost:${PORT}`);
});
