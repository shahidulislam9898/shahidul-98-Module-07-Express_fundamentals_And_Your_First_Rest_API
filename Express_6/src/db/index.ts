import { Pool } from "pg";
import config from "../config";

// connnection pool with config>index.ts
export const pool = new Pool({
  connectionString: config.ConnectingString,
});

export const initDBExpress_6 = async () => {
  try {
    //* create users table
    await pool.query(
      `
            CREATE TABLE IF NOT EXISTS users(
                  id SERIAL PRIMARY KEY, 
                   name VARCHAR(255), 
                  email VARCHAR (255) UNIQUE NOT NULL, 
                  password VARCHAR(255) NOT NULL, 
                  age INT, 
                  is_active BOOLEAN DEFAULT true,
                  role VARCHAR(20) DEFAULT 'user',
                  create_at TIMESTAMP DEFAULT NOW(),
                  updated_at TIMESTAMP DEFAULT NOW()          
            )
            `,
    );

    //* create profile table
    await pool.query(
      `
      CREATE TABLE IF NOT EXISTS profile(
        id SERIAL PRIMARY KEY, 
        user_id INT UNIQUE REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE,
        bio TEXT, 
        address TEXT, 
        phone VARCHAR(15),
        gender VARCHAR(15),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()      
      )
      `,
    );
    console.log("table created cussessfylly in database");
  } catch (error: any) {
    console.log("failed to create table within database", error);
  }
};
