const bcrypt = require("bcrypt");
const db = require("../db");

const registerHotel = async (req, res) => {
    const {
        hotelName,
        hotelEmail,
        hotelPhone,
        city,
        country,
        hotelAddress,
        hotelType,
        roomCount,
        firstName,
        lastName,
        email,
        password
    } = req.body;

    // Basic validation
    if (
        !hotelName ||
        !hotelEmail ||
        !city ||
        !country ||
        !hotelAddress ||
        !hotelType ||
        !roomCount ||
        !firstName ||
        !lastName ||
        !email ||
        !password
    ) {
        return res.status(400).json({
            success: false,
            message: "Please complete all required fields."
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 8 characters."
        });
    }

    if (Number(roomCount) < 1) {
        return res.status(400).json({
            success: false,
            message: "Room count must be at least 1."
        });
    }

    const client = await db.connect();

    try {
        await client.query("BEGIN");

        // Check if hotel email already exists
        const existingHotel = await client.query(
            "SELECT id FROM hotels WHERE email = $1",
            [hotelEmail]
        );

        if (existingHotel.rows.length > 0) {
            await client.query("ROLLBACK");

            return res.status(409).json({
                success: false,
                message: "A hotel with this email already exists."
            });
        }

        // Check if owner email already exists
        const existingUser = await client.query(
            "SELECT id FROM users WHERE email = $1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            await client.query("ROLLBACK");

            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        // Generate username
        const baseUsername =
            `${firstName}.${lastName}`
                .toLowerCase()
                .replace(/[^a-z0-9.]/g, "");

        let username = baseUsername;

        let usernameNumber = 1;

        while (true) {
            const usernameCheck = await client.query(
                "SELECT id FROM users WHERE username = $1",
                [username]
            );

            if (usernameCheck.rows.length === 0) {
                break;
            }

            username = `${baseUsername}${usernameNumber}`;
            usernameNumber++;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create hotel
        const hotelResult = await client.query(
            `
            INSERT INTO hotels
            (
                hotel_name,
                email,
                phone,
                address,
                city,
                country,
                hotel_type,
                room_count
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING id, hotel_name, email
            `,
            [
                hotelName,
                hotelEmail,
                hotelPhone || null,
                hotelAddress,
                city,
                country,
                hotelType,
                Number(roomCount)
            ]
        );

        const hotel = hotelResult.rows[0];

        // Create hotel owner account
        const userResult = await client.query(
            `
            INSERT INTO users
            (
                first_name,
                last_name,
                username,
                email,
                password,
                role,
                phone,
                hotel_id
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING
                id,
                first_name,
                last_name,
                username,
                email,
                role,
                hotel_id
            `,
            [
                firstName,
                lastName,
                username,
                email,
                hashedPassword,
                "Manager",
                hotelPhone || null,
                hotel.id
            ]
        );

        const user = userResult.rows[0];

        await client.query("COMMIT");

        return res.status(201).json({
            success: true,
            message: "Hotel registered successfully.",
            hotel,
            user
        });

    } catch (error) {

        await client.query("ROLLBACK");

        console.error("Hotel registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to register hotel."
        });

    } finally {
        client.release();
    }
};

module.exports = {
    registerHotel
};