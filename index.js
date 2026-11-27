import express from "express";
import "dotenv/config";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";

import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";

import userRoutes from  "./routes/userRoutes.js"


const app = express();
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});


app.use(cors());
app.use(helmet());
app.use(limiter);
app.use(morgan("dev"));
app.use(express.json());




app.use("/api/users", userRoutes);
app.use(notFound)
app.use(errorHandler);

// Start server

const PORT = process.env.PORT;
  if (!PORT) {
    throw new Error("PORT is missing from environment variables");
}
app.listen(PORT, () => {
    console.log("Server running on port ",PORT);
});
