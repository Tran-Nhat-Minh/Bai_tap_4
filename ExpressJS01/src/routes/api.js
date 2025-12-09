const express = require('express');
const { createUser, createAdmin, handleLogin, getUser, getAccount, updateUserProfile } = require('../controllers/userController');
const { createProduct, getProducts, getProductById, updateProduct, deleteProduct, searchProducts } = require('../controllers/productController');
const { createCategory, getCategories, getCategoryById, getCategoryProducts, updateCategory, deleteCategory } = require('../controllers/categoryController');
const auth = require('../middleware/auth');
const { isAdmin, isUser, isAdminOrUser } = require('../middleware/role');
const { authLimiter, publicLimiter } = require('../middleware/rateLimiter');
const { loginValidation, registerValidation, validate: validateAuth } = require('../validations/auth.validation');
const { createProductValidation, updateProductValidation, validate: validateProduct } = require('../validations/product.validation');
const { createCategoryValidation, updateCategoryValidation, validate: validateCategory } = require('../validations/category.validation');
const { updateUserValidation, validate: validateUser } = require('../validations/user.validation');

const routerAPI = express.Router();

// Public routes (no auth required)
routerAPI.get("/", (req, res) => {
    return res.status(200).json("hello world api")
})

// Seed data endpoint (for development)
const { seedData } = require('../controllers/seedController');
routerAPI.post("/seed", seedData);

// Auth routes with rate limiting and validation
routerAPI.post("/register", authLimiter, registerValidation, validateAuth, createUser);
routerAPI.post("/login", authLimiter, loginValidation, validateAuth, handleLogin);
// Create admin endpoint (public for development, should be protected in production)
routerAPI.post("/create-admin", createAdmin);

// Public product routes with rate limiting
routerAPI.get("/products", publicLimiter, getProducts);
routerAPI.get("/products/search", publicLimiter, searchProducts);
routerAPI.get("/products/:id", publicLimiter, getProductById);

// Public category routes with rate limiting
routerAPI.get("/categories", publicLimiter, getCategories);
routerAPI.get("/categories/:id", publicLimiter, getCategoryById);
routerAPI.get("/categories/:id/products", publicLimiter, getCategoryProducts);

// Protected routes (require authentication)
routerAPI.use(auth);

// User routes (require user role)
routerAPI.get("/user", getUser);
routerAPI.get("/account", getAccount);
routerAPI.put("/user/profile", isUser, updateUserValidation, validateUser, updateUserProfile);

// Admin-only product routes
routerAPI.post("/products", isAdmin, createProductValidation, validateProduct, createProduct);
routerAPI.put("/products/:id", isAdmin, updateProductValidation, validateProduct, updateProduct);
routerAPI.delete("/products/:id", isAdmin, deleteProduct);

// Admin-only category routes
routerAPI.post("/categories", isAdmin, createCategoryValidation, validateCategory, createCategory);
routerAPI.put("/categories/:id", isAdmin, updateCategoryValidation, validateCategory, updateCategory);
routerAPI.delete("/categories/:id", isAdmin, deleteCategory);

module.exports = routerAPI;
