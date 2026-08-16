require("dotenv").config();

const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// =========================
// REGISTER
// =========================
const register = async (req, res) => {
    try {
        const { full_name, email, password, role } = req.body;

        if (!full_name || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!["student", "teacher", "admin"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });
        }

        const [existingUser] = await db.query(
            "SELECT user_id FROM users WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const password_hash = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            `INSERT INTO users
            (full_name, email, password_hash, role)
            VALUES (?, ?, ?, ?)`,
            [full_name, email, password_hash, role]
        );

        res.status(201).json({
            success: true,
            message: "Registration successful",
            user_id: result.insertId
        });

    } catch (error) {
        console.error("REGISTRATION ERROR:");
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// LOGIN
// =========================
const login = async (req, res) => {
    console.log("LOGIN FUNCTION CALLED");

    try {
        const { email, password } = req.body;

        console.log("Login email:", email);

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET IS MISSING FROM ENVIRONMENT");
            return res.status(500).json({
                success: false,
                message: "JWT configuration error"
            });
        }

        console.log("JWT_SECRET loaded successfully");

        // Find user
        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        console.log("Users found:", users.length);

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        // Compare password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        console.log("Password match:", passwordMatch);

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                user_id: user.user_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        console.log("JWT token created successfully");

        // Send response
        res.json({
            success: true,
            message: "Login successful",
            token,
            user: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("================================");
        console.error("LOGIN ERROR:");
        console.error(error);
        console.error("================================");

        res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// =========================
// EXPORT
// =========================
module.exports = {
    register,
    login
};