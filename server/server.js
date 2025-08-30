 
 import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./configs/db.js";
import cors from "cors";

// Import routes
import userRouter from "./routes/userRoutes.js";
import chatRouter from "./routes/chatRoutes.js";
import messageRouter from "./routes/messageRouter.js";
import creditRouter from "./routes/creditRoutes.js";
import { stripeWebhooks } from "./controllers/webhook.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to DB
connectDB();
app.post('/api/stripe',express.raw({type: 'application/json'}), stripeWebhooks);


  // Routes
app.use("/api/user", userRouter);
app.use("/api/chat", chatRouter);
app.use("/api/message", messageRouter);
app.use("/api/credit", creditRouter);

// Default route
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "API is running..." });
});

// Server listen
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
