const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoute = require("./routes/productRoute");

const app = express();
dotenv.config();
const PORT = process.env.PORT || 3000;
//! Parse incoming request bodies that has JSON data and make the data available in the req.body
app.use(express.json());

app.use("/api/products", productRoute);

app.listen(PORT, () => {
  connectDB();
  console.log("Server started on port 3000");
});
