import express from "express";

const productsRouter = express.Router();

let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 }
];



productsRouter.get('/', (req, res) => {
    res.json(products );
});

productsRouter.post('/', (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };

    products.push(newProduct);

    res.json(products);
});

productsRouter.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    products = products.filter(product => product.id !== id);

    res.send("Product deleted");
});
export default productsRouter;