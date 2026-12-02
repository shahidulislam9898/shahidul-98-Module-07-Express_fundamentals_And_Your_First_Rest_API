### typescript express server project setup squeence

## 0. Folder Structure:

      node_modules
      src
            config
                  index.ts
            db
                  index.ts
            app.ts
            server.ts
      .env
      .gitignore
      package-lock.json
      package.json
      README.MD
      tsconfig.json

## 1. To get file

      package.json
      npm init -y
      npx tsc --init
      npm install express pg dotenv cors
      npm install -D typescript tsx @types/node @types/express @types/pg @types/cors

## 2. Configure: package.json

      Change this
      "main": "src/server.ts",

      Add two things
      "scripts": {
      "dev": "tsx watch src/server.ts",
      "start": "node dist/server.js",
      },

      Change this
      "type": "module",

## 3. Configure: tsconfig.json

      Uncomment the foloing file
      "rootDir": "./src",
      "outDir": "./dist",

      Change this
      "module": "esnext",

      Add this bundiler file
      "moduleResolution":"bundler",

      Comment the following
      // "types": [],

      Uncomment the following
      "lib": ["esnext"],
      "types": ["node"],

      Comment the following
      // "verbatimModuleSyntax": true,

      Add two things
      "include": ["src/**/*ts"],
      "exclude": ["node_modules", "dist"]

## 4. Create File under root: .env

      NODE_ENVIRONMENT= "Development"
      PORT = 5000
      DATABASE_URL=
      JWT_SECTRET=asdfg

## 5. config> index.ts:

Create config folder under root
Create index.ts file under config folder

      import dotenv from "dotenv";
      import path from "path";

      dotenv.config({
      path: path.join(process.cwd(), ".env"),
      });

      const config = {
      port: process.env.PORT || 5000,
      node_env: process.env.NODE_ENV,
      ConnectionString: process.env.DATABASE_URL as string,
      jwt_secret: process.env.JWT_SECRET,
      };

export default config;

## 6. db> index.ts

      Create db folder under root
      Create index.ts file under db folder
      import { Pool } from "pg";
      import config from "../config/index";

      const pool = new Pool({
      connectionString: config.ConnectionString,
      });
      7
      src>app.ts
      Create app.ts file under src folder
      import express, { type Application } from "express";

      const app: Application = express();

      export default app;

## 7. src>server.ts : Create server.ts file under src folder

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

## 9. Run the project : npm run dev

      > express_4@1.0.0 dev
      > tsx watch src/server.ts

      ◇ injected env (4) from .env
      Database server is connected on: 2026-12-02T11:22:16.388Z
      Server is running on port: 5000

## 10. Run the serve on browser: through root url using get method

      import express, { type Application, Request, Response } from "express";

      const app: Application = express();

      //create root route for browser
      app.get("/", (req: Request, res: Response) => {
      res.send("Express server is running on browser");
      });

      export default app;

## 11. Create user interface : user.interface.ts

      // user information
      export interface IUser {
      id: string;
      name: string | null;
      email: string;
      password: string;
      age?: number | null;
      roll?: string;
      is_active: boolean;
      created_at: Date;
      updated_at: Date;
      }

      // Data received form client: to create an user
      export interface ICreateUser {
      name: string;
      email: string;
      password: string;
      age?: number;
      }

## 12. Create database table and connect the database again with neon db web form

      ## Step 01 : db>index.ts

      import { Pool } from "pg";
      import config from "../config/index";

      export const pool = new Pool({
      connectionString: config.ConnectionString,
      });

      export const initDBExpress_04 = async () => {
            try
            {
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
            }
            catch (error: any)
            {
                  console.log(error);
            }
      };

      ## Step 02 : src>server.ts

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
