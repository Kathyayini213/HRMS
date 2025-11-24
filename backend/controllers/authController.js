const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Organisation, User } = require("../models");

module.exports = {

  // REGISTER -----------------------
  register: async (req, res) => {
    try {
      const { organisationName, email, password, name } = req.body;

      // 1. Create Organisation
      const org = await Organisation.create({
        name: organisationName
      });

      // 2. Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 3. Create Admin User
      const user = await User.create({
        organisation_id: org.id,
        email,
        password_hash: hashedPassword,
        name
      });

      // 4. JWT Generate
      const token = jwt.sign(
        {
          id: user.id,
          organisationId: user.organisation_id,
          email: user.email,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return res.json({
        message: "Organisation & Admin created",
        token
      });

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Registration failed" });
    }
  },
// LOGIN ---------------------------- 
login: async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ error: "User not found" });

    // 2. Compare password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    // 3. Generate JWT Token
    const token = jwt.sign(
      {
        id: user.id,
        organisationId: user.organisation_id,   // ✅ FIXED HERE
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    // 4. Send user + token
    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        organisationId: user.organisation_id,
        name: user.name
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}
};