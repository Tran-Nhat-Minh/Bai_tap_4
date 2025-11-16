const { createUserService, loginService, getUserService } = require('../services/userService');

const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({
                EC: 1,
                EM: "Thiếu thông tin bắt buộc (name, email, password)"
            });
        }

        // Call service
        const user = await createUserService(name, email, password);

        if (!user) {
            return res.status(400).json({
                EC: 2,
                EM: "Email đã tồn tại, vui lòng chọn email khác"
            });
        }

        return res.status(201).json({
            EC: 0,
            EM: "Tạo user thành công",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log(">>> Error in createUser:", error);
        return res.status(500).json({
            EC: -1,
            EM: "Lỗi server"
        });
    }
}

const handleLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                EC: 1,
                EM: "Thiếu email hoặc password"
            });
        }

        // Call service
        const result = await loginService(email, password);

        if (result && result.EC === 0) {
            return res.status(200).json({
                EC: 0,
                EM: "Login thành công",
                access_token: result.access_token,
                user: result.user
            });
        } else {
            return res.status(401).json({
                EC: result.EC,
                EM: result.EM
            });
        }

    } catch (error) {
        console.log(">>> Error in handleLogin:", error);
        return res.status(500).json({
            EC: -1,
            EM: "Lỗi server"
        });
    }
}

const getUser = async (req, res) => {
    try {
        const users = await getUserService();

        return res.status(200).json({
            EC: 0,
            EM: "Lấy danh sách user thành công",
            data: users
        });

    } catch (error) {
        console.log(">>> Error in getUser:", error);
        return res.status(500).json({
            EC: -1,
            EM: "Lỗi server"
        });
    }
}

const getAccount = async (req, res) => {
    try {
        // req.user được set từ middleware auth
        return res.status(200).json({
            EC: 0,
            EM: "Lấy thông tin account thành công",
            data: req.user
        });

    } catch (error) {
        console.log(">>> Error in getAccount:", error);
        return res.status(500).json({
            EC: -1,
            EM: "Lỗi server"
        });
    }
}

module.exports = {
    createUser,
    handleLogin,
    getUser,
    getAccount
}