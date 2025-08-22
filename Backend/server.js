import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import clerkWebhooks from "./controllers/clerkWebhooks.js";

connectDB();

const app = express();
app.use(cors());

// ✅ Clerk webhook route (must use express.raw)
app.post(
  "/api/clerk",
  express.raw({ type: "application/json" }),
  clerkWebhooks
);

// ✅ JSON parser for other routes
app.use(express.json());

app.get("/", (req, res) => res.send("API is working 🚀"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));














// import express from "express";
// import "dotenv/config";
// import cors from "cors";
// import connectDB from "./configs/db.js";
// import { clerkMiddleware } from '@clerk/express';
// import clerkWebhooks from "./controllers/clerkWebhooks.js"; // fixed path + extension

// connectDB();

// const app = express();
// app.use(cors());
// //Middleware
// app.use(express.json()); // fixed
// app.use(clerkMiddleware());

// // API to listen to clerk webhooks
// app.use("/api/clerk", clerkWebhooks);

// app.get("/", (req, res) => res.send("API is working almost"));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`server is running on ${PORT}`));
