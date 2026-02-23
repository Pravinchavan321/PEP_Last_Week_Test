const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
    { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
    { id: 2, name: "Shoes", price: 2000, category: "Footwear" },
];

let nextId = 3;

const loggingMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
};

app.use(loggingMiddleware);

const validateProduct = (req, res, next) => {
    const { name, price, category } = req.body;

    if (!name || typeof name !== "string") {
        return res
            .status(400)
            .json({ error: "Invalid or missing 'name' (must be a string)" });
    }

    if (price === undefined || typeof price !== "number" || price <= 0) {
        return res
            .status(400)
            .json({ error: "Invalid or missing 'price' (must be a positive number)" });
    }

    if (!category || typeof category !== "string") {
        return res
            .status(400)
            .json({ error: "Invalid or missing 'category' (must be a string)" });
    }

    next();
};

app.get("/products", (req, res) => {
    res.json(products);
});

app.get("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find((p) => p.id === id);

    if (!product) {
        return res.status(404).json({ message: `Product with ID ${id} not found` });
    }

    res.json(product);
});

app.post("/products", validateProduct, (req, res) => {
    const { name, price, category } = req.body;
    const newProduct = { id: nextId++, name, price, category };
    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct,
    });
});

app.put("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: `Product with ID ${id} not found` });
    }

    const { name, price, category } = req.body;
    if (name) products[index].name = name;
    if (price) products[index].price = price;
    if (category) products[index].category = category;

    res.json({
        message: "Product updated successfully",
        product: products[index],
    });
});

app.delete("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: `Product with ID ${id} not found` });
    }

    const deletedProduct = products.splice(index, 1);

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct[0],
    });
});

app.listen(PORT, () => {
    console.log(`Products API with Middleware is running on http://localhost:${PORT}`);
});
