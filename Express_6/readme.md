## 01. package.json file

## 02. tsconfig.json file

## 03. .env file

## 04. src>app.ts

import express, { Application } from "express";
const app: Application = express();
export default app;

## 05. sec>server.ts

const main = async () => {
try {
app.listen(config.port, () => {
console.log("server in running on port", config.port);
});
} catch (error: any) {
console.log("failed to connect with database", error);
}
};
main();

## 06. ser>config>index.ts

import dotenv from "dotenv";
import path from "path";

// Creating path
dotenv.config({
path: path.join(process.cwd(), ".env"),
});

// Creating configuration
const config = {
port: process.env.PORT || 5000,
node_env: process.env.NODE_ENVIRONMENT,
ConnectingString: process.env.DATABASE_URL as string,
jwt_secret: process.env.JWT_SECRET,
};

export default config;

## 07. sec>db>index.ts
