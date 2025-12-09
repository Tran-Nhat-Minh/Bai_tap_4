const Product = require('../models/product');

const createProductService = async (name, description, price, quantity, categoryId, image) => {
  try {
    const product = await Product.create({
      name,
      description,
      price,
      quantity,
      categoryId,
      image: image || ''
    });
    return product;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getProductsService = async (skip = 0, limit = 20, categoryId = null) => {
  try {
    const query = categoryId ? { categoryId } : {};
    const products = await Product.find(query);
    
    // Manual pagination for memory store
    const start = parseInt(skip);
    const end = start + parseInt(limit);
    const paginatedProducts = products.slice(start, end);
    
    const total = await Product.countDocuments(query);
    
    return {
      products: paginatedProducts,
      total,
      skip: start,
      limit: parseInt(limit)
    };
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getProductByIdService = async (id) => {
  try {
    const product = await Product.findOne({ _id: id });
    return product;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const updateProductService = async (id, updateData) => {
  try {
    const product = await Product.findByIdAndUpdate(id, updateData, { new: true });
    return product;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const deleteProductService = async (id) => {
  try {
    const product = await Product.findByIdAndDelete(id);
    return product;
  } catch (error) {
    console.log(error);
    return null;
  }
};

module.exports = {
  createProductService,
  getProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService
};

