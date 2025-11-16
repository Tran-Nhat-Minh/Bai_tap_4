const express = require('express');
const { createUser, handleLogin, getUser, getAccount } = require('../controllers/userController');
const auth = require('../middleware/auth');  // hoặc { auth } nếu export theo kiểu {}
const delay = require('../middleware/delay');

const routerAPI = express.Router();

routerAPI.use(auth);  // Áp dụng middleware cho tất cả routes

routerAPI.get("/", (req, res) => {
    return res.status(200).json("hello world api")
})

routerAPI.post("/register", createUser);
routerAPI.post("/login", handleLogin);

routerAPI.get("/user", getUser);
routerAPI.get("/account", delay, getAccount);

module.exports = routerAPI;