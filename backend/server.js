
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

// Creates the admin account from .env the first time the server starts
const ensureAdmin = async () => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return;
  const email = ADMIN_EMAIL.trim().toLowerCase();
  if (await User.findOne({ email })) return;
  await User.create({ name: "CB KARE Admin", email, password: await bcrypt.hash(ADMIN_PASSWORD, 12), role: "admin" });
  console.log(`Admin account created: ${email}`);
};

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CB-KARE Recruitment Portal API is running!"
  });
});

const startServer = async () => {
  try {
    await connectDB();
    await ensureAdmin();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();
