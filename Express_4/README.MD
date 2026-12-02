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

## 5. config> index.ts: src/config/index.ts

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

## 6. db> index.ts : src/db/index.ts

      Create db folder under root
      Create index.ts file under db folder
      import { Pool } from "pg";
      import config from "../config/index";

      const pool = new Pool({
      connectionString: config.ConnectionString,
      });
      7
      src>app.ts: src/app.ts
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

====== End of Database Connection ===============

## ====== Start Create User ===============

## 11. Create user interface : src/modules/user/user.interface.ts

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

## 12. Create database table:src/config/db.ts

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

## 13.Model – Database Operations : src/modules/user/user.model.ts

      import { pool } from "../../db";
      import { ICreateUser } from "./user.interface";
      import bcrypt from "bcrypt";

      //*01 Create User
      const createUser = async (payLoad: ICreateUser) => {
      // destrictring the data through payLoad
      const { name, email, password, age } = payLoad;

      // bcrypt password installing bcrypt
      const hash_password = await bcrypt.hash(password, 10);

      // Database query for creating/Inserting data into database
      const result = await pool.query(
      `
            INSERT INTO users (name, email, password, age)
            VALUES($1, $2, $3, $4)
            RETURNING *
      `,
      [name ?? null, email ?? null, password, age ?? null],
      );
      return result.rows[0];
      };

      export const userModel = {
      createUser,
      };

      এখানে কী শিখলেন?

      Function SQL Operation
      createUser() INSERT

      বিশেষ বিষয়: RETURNING ব্যবহার করার কারণে Database থেকে পরিবর্তিত বা তৈরি হওয়া Data সরাসরি পাওয়া যায়।

      এখানে Password API Response-এ পাঠানো হচ্ছে না। তবে Production Project-এ Password অবশ্যই bcrypt দিয়ে Hash করে Database-এ সংরক্ষণ করবেন।

## 14. Service – Business Logic: src/modules/user/user.service.ts

      import { ICreateUser } from "./user.interface";
      import { userModel } from "./user.model";

      //* 01 Create user into db/database
      const createUserIntoDB = async (payLoad: ICreateUser) => {
      if (!payLoad.name || !payLoad.email || !payLoad.password) {
      throw Error("name, email and password are required!!");
      }

      if (payLoad.age !== undefined && payLoad.age < 0) {
      throw Error("Age cannot be negative or empty!!");
      }

      return await userModel.createUser(payLoad);
      };

      export const userService = {
      createUserIntoDB,
      };

      Service বনাম Model:
      ধরুন, আপনি একজন User তৈরি করতে চাচ্ছেন।
      - Service চেক করবে Name, Email এবং Password দেওয়া হয়েছে কি না।
      - Model SQL Query ব্যবহার করে Database-এ User Insert করবে।
      অর্থাৎ:
      Service = Business Logic
      Model = Database Query

## 15. Controller – Request and Response : src/modules/user/user.controller.ts

      Controller Client-এর কাছ থেকে Request গ্রহণ করবে এবং Service-এর মাধ্যমে কাজ সম্পন্ন করে Response পাঠাবে।

      import { Request, Response } from "express";
      import { userService } from "./user.service";
      import { fail } from "assert";

      // * Create User
      const createUser = async (req: Request, res: Response) => {
      try {
      const result = await userService.createUserIntoDB(req.body);
      return res.status(200).json({
            success: true,
            message: "User Create Susscessfully!!",
            data: result,
      });
      } catch (error: any) {
      return res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
      });
      }
      };

      export const userController = {
      createUser,
      };

      Controller-এর দায়িত্ব কী?

      1. Request গ্রহণ করা।
      2. Request থেকে req.body এবং req.params নেওয়া।
      3. Service Function কল করা।
      4. প্রয়োজন অনুযায়ী HTTP Status Code পাঠানো।
      5. JSON Response পাঠানো।

## 16. Route – API Endpoints : src/modules/user/user.route.ts

      src/modules/user/user.route.ts

      এখন আমাদের সব API Route একটি ফাইলে থাকবে।

      import { Router } from "express";
      import { userController } from "./user.controller";

      const router = Router();

      //* 01 Create user

      router.post("/", userController.createUser);

      //* Export router to app.ts
      export const userRouter = router;

## 17. App Configuration : src/app.ts

      import express, {
      type Application,
      Request,
      Response,
      urlencoded,
      } from "express";
      import cors from "cors";
      import { userRouter } from "./modules/users/user.route";

      const app: Application = express();

      //* Builtin middleware
      app.use(cors());
      app.use(express.json());
      app.use(express.text());
      app.use(urlencoded({ extended: true }));

      //* User create middleware
      app.use("api/v1/users", userRouter);

      //create root route for browser
      app.get("/", (req: Request, res: Response) => {
      res.send("Express server is running on browser");
      });

      export default app;

## ====== Start Create User ===============
