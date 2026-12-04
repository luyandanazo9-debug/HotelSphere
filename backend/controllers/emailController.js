const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

exports.sendTestEmail = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        await transporter.sendMail({
            from: `"HotelSphere" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "HotelSphere Test Email",
            html: `
                <h2>HotelSphere</h2>
                <p>This is a test email from your HotelSphere system.</p>
                <p>✅ Your mailer is working correctly.</p>
            `
        });

        res.json({
            success: true,
            message: "Email sent successfully"
        });

    } catch (error) {
        console.error("Mailer error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to send email",
            error: error.message
        });
    }
};
// -------------------------------
// Send Digital Room Key
// -------------------------------

exports.sendRoomKey = async (req, res) => {
    try {

        const {
            guestName,
            guestEmail,
            roomNumber,
            keyId,
            qrUrl,
            expires
        } = req.body;

        if (!guestEmail || !guestName || !roomNumber || !keyId || !qrUrl) {
            return res.status(400).json({
                success: false,
                message: "Missing room key information"
            });
        }

        await transporter.sendMail({

            from: `"HotelSphere" <${process.env.EMAIL_USER}>`,

            to: guestEmail,

            subject: `Your HotelSphere Digital Room Key - Room ${roomNumber}`,

            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">

                    <h2>🏨 HotelSphere</h2>

                    <p>Hello <strong>${guestName}</strong>,</p>

                    <p>
                        Your digital room key has been issued for
                        <strong>Room ${roomNumber}</strong>.
                    </p>

                    <div style="text-align: center; margin: 30px 0;">

                        <img
                            src="${qrUrl}"
                            alt="HotelSphere Digital Room Key"
                            style="width: 320px; height: 320px;"
                        >

                    </div>

                    <p>
                        <strong>Digital Key ID:</strong> ${keyId}
                    </p>

                    <p>
                        <strong>Expires:</strong> ${new Date(expires).toLocaleString()}
                    </p>

                    <p>
                        Please keep this QR code secure and present it
                        when accessing compatible hotel facilities.
                    </p>

                    <hr>

                    <p style="color: #666;">
                        This email was sent automatically by HotelSphere.
                    </p>

                </div>
            `
        });

        res.json({
            success: true,
            message: "Digital room key sent successfully"
        });

    } catch (error) {

        console.error("Room key email error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to send digital room key",
            error: error.message
        });

    }
};