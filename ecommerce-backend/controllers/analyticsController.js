import Product from "../models/product.js";

// GET /api/analytics/recommendations/:productId
export const getProductRecommendations = async (req, res, next) => {
  try {
    const currentProduct = await Product.findById(req.params.productId);
    if (!currentProduct) {
      res.status(404);
      throw new Error("Product not found");
    }

    const recommendations = await Product.find({
      _id: { $ne: currentProduct._id },
      $or: [
        { category: currentProduct.category },
        { brand: currentProduct.brand },
      ],
    })
      .sort({ rating: -1 })
      .limit(4);

    res.json({
      sourceProduct: currentProduct.name,
      recommendations,
    });
  } catch (error) {
    next(error);
  }
};