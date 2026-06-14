cat > server.js << 'EOF'
const express = require("express");
const cors = require("cors");

// routes import
const reelRoutes = require("./routes/reelRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// 🔥 API routes connect
app.use("/api", reelRoutes);

// test route
app.get("/", (req, res) => {
  res.send("🚀 Server Running...");
});

// server start
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
EOF