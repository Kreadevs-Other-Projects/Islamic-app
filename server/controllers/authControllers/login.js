const bcrypt = require("bcrypt"); 
const jwt = require("jsonwebtoken"); 
const pool = require("../../database"); 

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if the user exists
    const user = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (user.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // CHeck if email is verified
    if (!user.rows[0].is_verified) {
      return res.status(403).json({ error: "Email not verified" });
    }

    // Validate the password
    const validPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate a JWT token
    const token = jwt.sign(
      { id: user.rows[0].id, email: user.rows[0].email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token }); 
  } catch (error) {
    res.status(500).json({ error: "Internal server error" }); 
  }
};

module.exports = login;
