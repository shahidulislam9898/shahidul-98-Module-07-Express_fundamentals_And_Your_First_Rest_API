import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT || 5000,
  node_env: process.env.NODE_ENVIRONMENT,
  ConnetionString: process.env.DATABASE_URL as string,
  jwt_secret: process.env.JWT_SECTRET,
};

export default config;

// NODE_ENVIRONMENT= "Development"
// PORT = 5000
// DATABASE_URL="postgresql://neondb_owner:npg_Oqfi0FcSx3GV@ep-dawn-boat-bi290zlk.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require"
// JWT_SECTRET=asdfg
