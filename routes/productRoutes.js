import express from "express";

import {
  getProducts,
  createProduct,
  updateProduct,
  getStats,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);

router.get("/stats", getStats);

router.post("/", createProduct);

router.put("/:id", updateProduct);

export default router;