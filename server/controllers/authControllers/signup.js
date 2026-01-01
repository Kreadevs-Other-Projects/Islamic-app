const pool = require("../../database");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");

const signup = async (req, res) => {
  const { first_name, last_name, email, password } = req.body;

  // Validate input
  if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    // Check if user already exists
    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000); 

    // Send OTP via email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is ${otp}`,
    };
    try {
      await transporter.sendMail(mailOptions);
      console.log("Email sent successfully");
    } catch (error) {
      console.error("Error sending email:", error);
      return res.status(500).json({ error: "Failed to send OTP" });
    }

    // Save user to database
    const result = await pool.query(
      "INSERT INTO users (first_name, last_name, email, password, otp, is_verified) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [first_name, last_name, email, hashedPassword, otp, false]
    );

    res
      .status(201)
      .json({
        message: "User created successfully. OTP sent to email.",
        user: result.rows[0],
      });
  } catch (error) {
    console.error("Error during signup:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = signup;
