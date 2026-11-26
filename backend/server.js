
const dotenv = require("dotenv");

// Load environment variables first
dotenv.config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// Import routes after loading environment variables
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");
const emailRoutes = require("./routes/emailRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });

// API Routes
app.use("/api", productRoutes);
app.use("/admin", adminRoutes);
app.use("/email", emailRoutes);
app.use("/cart", cartRoutes);

// Static image uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at ${PORT}`);
});
