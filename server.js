const express = require("express");
const cookieParser = require("cookie-parser");
const logger = require("./middlewares/logger");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = 3000;

// Apply middleware
app.use(express.json());
app.use(cookieParser());
app.use(logger); // Global logger middleware for all incoming requests

// Mount user routes
app.use("/", userRoutes);

// Route 1: Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Express Server"
  });
});

// Route 4: Cookie route /login
app.get("/login", (req, res) => {
  res.cookie("user", "john", {
    httpOnly: true, // Enhances security by preventing client-side JavaScript access
    maxAge: 24 * 60 * 60 * 1000 // 1 day expiration
  });
  res.status(200).json({
    success: true,
    message: "Cookie 'user=john' has been set successfully."
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running and listening on http://localhost:${PORT}`);
});
