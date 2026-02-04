


import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import cors from "cors";
import productRoutes from "./routes/product.route.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors()); 
app.use("/api/products", productRoutes);
app.get("/", (req, res) => {
	res.send("API is running...");
});
app.listen(PORT, async () => {
	await connectDB();
	console.log(`Server started on port ${PORT}`);
});
