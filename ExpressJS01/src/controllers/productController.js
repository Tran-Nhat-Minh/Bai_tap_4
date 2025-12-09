const {
  createProductService,
  getProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService
} = require('../services/productService');

const createProduct = async (req, res) => {
  try {
    const { name, description, price, quantity, categoryId, image } = req.body;

    const product = await createProductService(name, description, price, quantity, categoryId, image);

    if (!product) {
      return res.status(400).json({
        EC: 1,
        EM: "Không thể tạo sản phẩm"
      });
    }

    return res.status(201).json({
      EC: 0,
      EM: "Tạo sản phẩm thành công",
      data: product
    });
  } catch (error) {
    console.log(">>> Error in createProduct:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Lỗi server"
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const skip = parseInt(req.query.skip) || 0;
    const limit = parseInt(req.query.limit) || 20;
    const categoryId = req.query.categoryId || null;

    const result = await getProductsService(skip, limit, categoryId);

    if (!result) {
      return res.status(400).json({
        EC: 1,
        EM: "Không thể lấy danh sách sản phẩm"
      });
    }

    return res.status(200).json({
      EC: 0,
      EM: "Lấy danh sách sản phẩm thành công",
      data: result.products,
      pagination: {
        total: result.total,
        skip: result.skip,
        limit: result.limit,
        hasMore: result.skip + result.limit < result.total
      }
    });
  } catch (error) {
    console.log(">>> Error in getProducts:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Lỗi server"
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await getProductByIdService(id);

    if (!product) {
      return res.status(404).json({
        EC: 1,
        EM: "Không tìm thấy sản phẩm"
      });
    }

    return res.status(200).json({
      EC: 0,
      EM: "Lấy thông tin sản phẩm thành công",
      data: product
    });
  } catch (error) {
    console.log(">>> Error in getProductById:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Lỗi server"
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const product = await updateProductService(id, updateData);

    if (!product) {
      return res.status(404).json({
        EC: 1,
        EM: "Không tìm thấy sản phẩm"
      });
    }

    return res.status(200).json({
      EC: 0,
      EM: "Cập nhật sản phẩm thành công",
      data: product
    });
  } catch (error) {
    console.log(">>> Error in updateProduct:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Lỗi server"
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await deleteProductService(id);

    if (!product) {
      return res.status(404).json({
        EC: 1,
        EM: "Không tìm thấy sản phẩm"
      });
    }

    return res.status(200).json({
      EC: 0,
      EM: "Xóa sản phẩm thành công",
      data: product
    });
  } catch (error) {
    console.log(">>> Error in deleteProduct:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Lỗi server"
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};

