const bcrypt = require("bcrypt");
const pool = require("../db");

// POST /api/auth/login
const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validate input
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required."
            });
        }

        // Find user in PostgreSQL
        const result = await pool.query(
            `SELECT
                id,
                first_name,
                last_name,
                username,
                email,
                password,
                role,
                phone,
                active,
                last_login,
                created_at
             FROM users
             WHERE username = $1
             LIMIT 1`,
            [username]
        );

        // User doesn't exist
        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        const user = result.rows[0];

        // Don't allow inactive accounts to log in
        if (!user.active) {
            return res.status(403).json({
                success: false,
                message: "This account is inactive."
            });
        }

        // Compare submitted password with bcrypt hash
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        // Remove password before sending user data to browser
        delete user.password;

        // Update last login
        await pool.query(
            `UPDATE users
             SET last_login = CURRENT_TIMESTAMP
             WHERE id = $1`,
            [user.id]
        );

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            user
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
};

module.exports = {
    login
};
