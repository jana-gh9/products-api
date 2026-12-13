import express from "express";
import productsRouter from "./routes/products.js";


const app = express();

app.use(express.json());

app.use("/api/products", productsRouter);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


