
import  app from "../app.js"
import http from "http";
import dotenv from  "dotenv";
dotenv.config();
let port = normalizePort(process.env.PORT || 4000);
import {sequelize } from "../models/index.js";
if (process.argv.includes("-p")) {
  port = parseInt(process.argv[process.argv.indexOf("-p") + 1]);
}
app.set("port", port);
const server = http.createServer(app);
server.listen(port);
server.on("error", onError);
server.on("listening", onListening);
function normalizePort(val) {
  var port = parseInt(val, 10);
  if (isNaN(port)) {
    return val;
  }
  if (port >= 0) {
    return port;
  }
  return false;
}
function onError(error) {
  if (error.syscall !== "listen") {
    throw error;
  }
  var bind = typeof port === "string" ? "Pipe " + port : "Port " + port;
  switch (error.code) {
    case "EACCES":
      console.error(bind + " requires elevated privileges");
      process.exit(1);
      break;
    case "EADDRINUSE":
      console.error(bind + " is already in use");
      process.exit(1);
      break;
    default:
      throw error;
  }
}
async function onListening() {
  try {
    await sequelize.authenticate();
    console.log("Database Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
  var addr = server.address();
  var bind = typeof addr === "string" ? "pipe " + addr : "port " + addr.port;
  console.log("App is Listening on " + bind);
}
