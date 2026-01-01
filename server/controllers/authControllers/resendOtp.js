const pool = require("../../database");
const sendMail = require("../../utils/mailer");

const resendOtp = async (req, res) => {
  const { email } = req.body;

  try {
    // Validate email
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if user exists
    const user = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (user.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    // waiting (60 seconds)
    const lastOtpSent = user.rows[0].last_otp_sent;
    if (lastOtpSent && Date.now() - new Date(lastOtpSent).getTime() < 60000) {
      return res.status(429).json({
        message: "Please wait 60 seconds before requesting a new OTP",
        retryAfter: 60,
      });
    }

    // Generate a new 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Update the database with the new OTP
    await pool.query(
      "UPDATE users SET otp = $1, last_otp_sent = NOW() WHERE email = $2",
      [otp, email]
    );

    // Send the OTP via email
    try {
      await sendMail({
        to: email,
        subject: "New OTP Verification",
        text: `Your new verification code is: ${otp}`,
        html: `<b>${otp}</b>`,
      });
    } catch (error) {
      console.error("Error sending email:", error);
      return res.status(500).json({ message: "Failed to send OTP email" });
    }

    // Respond with success
    res.status(200).json({
      success: true,
      message: "OTP resent successfully",
      email: email,
    });
  } catch (error) {
    console.error("OTP Resend Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = resendOtp;
