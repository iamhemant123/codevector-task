import Product from "../models/Product.js";

// Get products with optional category filter and cursor-based pagination
export const getProducts = async (req, res) => {
  try {
    const {
      category,
      cursorCreatedAt,
      cursorId,
      limit = 20,
    } = req.query;

    const query = {};

    // Apply category filter if provided
    if (category) {
      query.category = category;
    }

    // Cursor pagination:
    // Fetch products created before the last product received by the client
    if (cursorCreatedAt && cursorId) {
      query.$or = [
        {
          createdAt: {
            $lt: new Date(cursorCreatedAt),
          },
        },
        {
          // Handle products having same createdAt timestamp
          createdAt: new Date(cursorCreatedAt),
          _id: {
            $lt: cursorId,
          },
        },
      ];
    }

    // Fetch products in descending order (latest first)
    const products = await Product.find(query)
      .select("-__v")
      .sort({
        createdAt: -1,
        _id: -1,
      })
      .limit(Number(limit))
      .lean();

    let nextCursor = null;

    if (products.length > 0) {
      const lastProduct = products[products.length - 1];

      // Send last product details so frontend can request next page
      nextCursor = {
        createdAt: lastProduct.createdAt,
        id: lastProduct._id,
      };
    }

    res.status(200).json({
      success: true,
      count: products.length,

      // If returned count equals requested limit,
      // there may be more records available
      hasMore: products.length === Number(limit),

      nextCursor,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create a new product
export const createProduct = async (req, res) => {
  try {
    const { name, category, price, unique_id } = req.body;

    // Validate required fields before creating product
    if (!name || !category || !price || !unique_id) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const product = await Product.create({
      name,
      category,
      price,
      unique_id,
    });

    res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update product by its MongoDB ID
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        // Return updated document instead of old one
        new: true,
      }
    );

    // Return 404 if product does not exist
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get overall product statistics
export const getStats = async (req, res) => {
  try {
    // Total number of products in collection
    const totalProducts = await Product.countDocuments();

    // Fetch unique categories only
    const categories = await Product.distinct("category");

    res.status(200).json({
      success: true,
      totalProducts,
      totalCategories: categories.length,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};