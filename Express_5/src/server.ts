import app from "./app";
import config from "./config";
import { initDBExpress_5, pool } from "./db";

const main = async () => {
  try {
    //* Database Initialize
    initDBExpress_5();

    //* Lister the app on console
    const time = await pool.query("SELECT NOW()");
    console.log("Database Connected at:", time.rows[0].now);

    app.listen(config.port, () => {
      console.log(`Server is connected at port no: ${config.port}`);
    });
  } catch (error: any) {
    console.log("Failed to connect database!!", error);
  }
};
main();
