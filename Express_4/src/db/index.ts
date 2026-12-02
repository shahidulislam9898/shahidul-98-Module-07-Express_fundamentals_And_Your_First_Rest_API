import { Pool } from "pg";
import config from "../config/index";

export const pool = new Pool({
  connectionString: config.ConnectionString,
});
