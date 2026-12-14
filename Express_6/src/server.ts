import app from "./app";
import config from "./config/index";
import { initDBExpress_6, pool } from "./db";

const main = async () => {
  try {
    // Database initialize with db>server.ts
    initDBExpress_6();

    // Listen the app on console as on: for showing date and time
    const time = await pool.query("SELECT NOW()");
    console.log("Databse Connected at: ", time.rows[0].now);

    // Listen the app on console as on: for showing port
    app.listen(config.port, () => {
      console.log("server in listening on port: ", config.port);
    });
  } catch (error: any) {
    console.log("failed to connect with database", error);
  }
};
main();
