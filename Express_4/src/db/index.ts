import { Pool } from "pg";
import config from "../config/index";

export const pool = new Pool({
  connectionString: config.ConnectionString,
});

export const initDBExpress_04 = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY, 
        name VARCHAR (255),
        email VARCHAR (255) NOT NULL UNIQUE,
        password VARCHAR (255) NOT NULL, 
        age INT, 
        roll VARCHAR(20) DEFAULT 'user', 
        
        is_active BOOLEAN DEFAULT true, 
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW())
      `);

    const time = await pool.query("SELECT NOW()");
    console.log("Database server is connected on:", time.rows[0].now);
  } catch (error: any) {
    console.log(error);
  }
};
