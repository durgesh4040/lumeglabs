import express from "express";
import morgan from "morgan";
import * as path from "path";
import cors from "cors";
// import { I18n } from "il8n";
import logger from "./config/winston.js";
import dotenv from  "dotenv";
import routes from "./routes/index.routes.js";

import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();
const app=express();
app.use(cors());
app.use((req, res, next) => {
  res.header("Cache-Control", "private, no-cache, no-store, must-revalidate");
  res.header("Expires", "-1");
  res.header("Pragma", "no-cache");
  next();
});
app.use(morgan("dev"));
app.use(
  "/public",
  express.static(path.join(__dirname, "../public"))
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));
app.set("etag", false);
if (process.env.APP_ENV === "prod") {
  app.use("/",routes);

} else {
   app.use("/api",routes);
}

app.use((req, res) => {
  res.status(404).send("We couldn't find the endpoint you were looking for!");
});

app.use(function (err, req, res, next) {
  logger.error(err);
  res.statusMessage = err;
  res.status(500).send({
    status: "error",
    message: "Server error, Something wents wrong!",
    error: err,
  });
});
export default app;
