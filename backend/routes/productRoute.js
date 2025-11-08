const express = require("express");
const {
  createProduct,
  fetchProducts,
  deleteProduct,
  updateProduct,
} = require("../controllers/productController");

const router = express.Router();

//todo create
router.post("/", createProduct);

//todo read
router.get("/", fetchProducts);

//todo delete
router.delete("/:id", deleteProduct);

//todo update
router.put("/:id", updateProduct);

module.exports = router;
