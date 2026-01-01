const pool = require("../../database");

const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  try {
    // Check if user exists
    const user = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (user.rows.length === 0) {
      return res.status(400).json({ message: "User does not exist" });
    }

    // Validate OTP
    if (user.rows[0].otp !== parseInt(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Update user as verified
    await pool.query("UPDATE users SET is_verified = true WHERE email = $1", [
      email,
    ]);

    res.status(200).json({ message: "OTP verified successfully" });
  } catch (error) {
    console.error("Error during OTP verification:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = verifyOtp;
