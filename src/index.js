import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import healthCheckRouter from "./routes/health-check.js";
import errorHandler from "./middlewares/error-handler.js";
import NotFoundError from "./errors/not-found-error.js";

// === vars ===
const app = express();
const PORT = process.env.PORT || 4003;

// === Middlewares ===
app.use(express.static("public"));
app.use(morgan("dev"));
app.use(helmet());
app.use(express.json()); //to post request form get in health-check.js
app.use(express.urlencoded({ extended: true }));

//Routes
app.use("/api/v1/health-check", healthCheckRouter);

/**
 * @method GET
 * @path /docs
 */
app.get("/docs", (req, res) => {
  res.send("docs...");
});

// === Catch all routes ===
app.all("/{*any}", (req, res) => {
  throw new NotFoundError();
});

// === Errors ===
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
