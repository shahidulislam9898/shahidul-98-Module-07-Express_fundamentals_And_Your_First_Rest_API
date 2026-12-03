import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT || 5000,
  node_env: process.env.NODE_ENVIRONMENT,
  ConnetionString: process.env.DATABASE_URL as string,
  jwe_secret: process.env.JWT_SECTRET,
};

export default config;
