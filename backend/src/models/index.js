import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { Sequelize, DataTypes } from "sequelize";
import process from "process";
import configFile from "../config/config.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const basename = path.basename(__filename);

const env = process.env.NODE_ENV || "development";
const config = configFile[env];

const db = {};
let sequelize;

if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}
for (const file of fs.readdirSync(__dirname)) {
  if (
    file.startsWith(".") ||
    file === basename ||
    !file.endsWith(".js") ||
    file.endsWith(".test.js")
  ) continue;

  const fileUrl = pathToFileURL(
    path.join(__dirname, file)
  ).href;

  const modelModule = await import(fileUrl);
  const factory = modelModule.default || modelModule;
  const model = factory(sequelize, DataTypes);

  db[model.name] = model;
}
for (const modelName of Object.keys(db)) {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
}
db.sequelize = sequelize;
db.Sequelize = Sequelize;
export default db;
export { sequelize };
