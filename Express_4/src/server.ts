import app from "./app";
import config from "./config";
import { initDBExpress_04, pool } from "./db";

const main = async () => {
  try {
    //* initialized the database and connection with neon db
    initDBExpress_04();

    //* listen the app on console
    app.listen(config.port, () => {
      console.log(`Server is running on port: ${config.port}`);
    });
  } catch (error: any) {
    console.log("Failed connect database server!!", error);
  }
};

main();
