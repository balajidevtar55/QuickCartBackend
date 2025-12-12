import express from 'express';
const app = express();
import bodyParser from 'body-parser';
import cors from 'cors';
import prodcutroute from './routes/prodcutroute.js';
import authRoutes from './routes/authRoutes.js';
import connectDB from './Connect.js';
import cartRoutes from "./routes/cartRoutes.js";
import paymentRoutes from "./routes/payment.js";
import orderRoutes from "./routes/orderRoutes.js";
import checkerRoutes from "./routes/checkerRoutes.js";
let port = 5000;

app.use(bodyParser.json()); // for application/json
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
connectDB();

app.get('/', (req, res) => {
    res.send("Hello from Express");
});
app.use("/api/products", prodcutroute);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/checker", checkerRoutes);
app.listen(port, () => {
    console.log("Sever listening on port " + port);
})