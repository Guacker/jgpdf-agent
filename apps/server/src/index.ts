import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { healthRouter } from "./routes/health";

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.use("/health", healthRouter);

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
