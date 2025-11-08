const mongoose = require("mongoose");
const Product = require("../models/Product");

const createProduct = async (req, res) => {
  // user will send this data on the frontend
  const product = req.body;

  if (!product.name || !product.price || !product.image) {
    res
      .status(400)
      .json({ success: false, message: "Please provide all fields" });
    return;
  }

  const newProduct = await Product.create(product);

  try {
    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error in creating product", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const fetchProducts = async (req, res) => {
  try {
    // pass an empty object in the find method , fetches everything
    const products = await Product.find({});
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.log("error in fetching products", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const deleteProduct = async (req, res) => {
  // get the id from the url
  const { id } = req.params;

  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "product deleted" });
  } catch (error) {
    console.log("error in deleting products", error.message);
    res.status(404).json({ success: false, message: "product not found" });
  }
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const body = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res
      .status(404)
      .json({ success: false, message: "Invalid id : Product not found" });
    return;
  }
  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, body, {
      new: true,
    });
    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = { createProduct, fetchProducts, deleteProduct, updateProduct };
