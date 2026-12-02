import app from "./app";
import config from "./config";
import { pool } from "./db";

const main = async () => {
  try {
    const time = await pool.query("SELECT NOW()");
    console.log("Database server is connected on:", time.rows[0].now);

    app.listen(config.port, () => {
      console.log(`Server is running on port: ${config.port}`);
    });
  } catch (error: any) {
    console.log("Failed connect database server!!", error);
  }
};

main();
