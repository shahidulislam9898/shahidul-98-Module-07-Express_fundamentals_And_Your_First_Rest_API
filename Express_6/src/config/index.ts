import dotenv from "dotenv";
import path from "path";

//* Creating path
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

//* Creating configuration
const config = {
  port: process.env.PORT || 5000,
  node_env: process.env.NODE_ENVIRONMENT,
  ConnectingString: process.env.DATABASE_URL as string,
  jwt_secret: process.env.JWT_SECRET,
};

export default config;
