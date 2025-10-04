import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import usersRoutes from "./routes/users.routes.js";
import briefContactRoutes from "./routes/contact.routes.js";
import { connectMongo } from "./db/mongoose.js";

const app = express();

// ----------------------
// Middleware
// ----------------------
app.use(
  cors({
    origin: true,
    credentials: true, // if you use cookies or auth headers
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"], // allow JWT via header
  })
);

app.use(express.json());

// ----------------------
// Test / health routes
// ----------------------
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

// Example test route
app.get("/api/users", (req, res) => {
  res.json({ message: "users ok" });
});

// ----------------------
// Your existing routes
// ----------------------
app.use("/auth", authRoutes);
app.use("/users", usersRoutes);
app.use("/api", briefContactRoutes);

// ----------------------
// Start server after DB connection
// ----------------------
const PORT = process.env.PORT || 3000;

connectMongo()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server listening on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  });
