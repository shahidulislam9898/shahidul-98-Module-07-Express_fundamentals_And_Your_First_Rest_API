import express, { Application, Request, Response } from "express";

const app: Application = express(); // express app instance server is called on this instance app
const port = 3000;
import Pool from "pg"; // import pg module for PostgreSQL database connection

// Middleware to show requested data from client or postman in console
app.use(express.json()); // middleware to parse incoming JSON requests
app.use(express.urlencoded({ extended: true })); // middleware to parse incoming URL-encoded requests
app.use(express.text()); // middleware to parse incoming text requests

const pool = new Pool.Pool({
  connectionString:
    "postgresql://neondb_owner:npg_Uvd7yt4PoTkK@ep-damp-salad-bi516a0p.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require",
});
// console.log("pool:", pool);

//* Initialize the database and create the users table if it doesn't exist
const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY, 
      name VARCHAR(255), 
      email VARCHAR(255) NOT NULL UNIQUE, 
      password VARCHAR(255) NOT NULL, 
      age INT,

      is_active BOOLEAN DEFAULT true, 
      created_at  TIMESTAMP DEFAULT NOW(),
      updated_at  TIMESTAMP DEFAULT NOW()   
      )
      `);
    console.log("Database initialized successfully.");
  } catch (error) {
    console.log(error);
    // res.status(500).json({
    //   success: false,
    //   message: "Database initialization failed.",
    //   error: error,
    // });
  }
};

//* Call the initDB function to initialize the database and create the users table
initDB();

//* Root route for browser*/: 01
app.get("/", (req: Request, res: Response) => {
  //   res.send("Welcome to Express Server! This is the root route.");
  //   console.log(req.method, req.url, req.headers);
  res.status(200).json({
    success: true,
    message: "Welcome to Express Server! This is the root route.",
    author: "Md. Shahidul Islam Liton",
  });
});

//* Create a new user using the POST method: 02
app.post("/api/v1/users", async (req: Request, res: Response) => {
  try {
    //   console.log(req.body); // show all data in console
    //   const body = req.body; // show all data in postman or client
    const { name, email, age, password } = req.body; // destructuring data from req.body
    const result = await pool.query(
      `
    INSERT INTO users (name, email, age, password) VALUES ($1, $2, $3, $4) RETURNING *;
    
    `,
      [name, email, age, password],
    );
    // console.log("result:", result.rows[0]); // show only the inserted data in console
    return res.status(201).json({
      success: true,
      message: "User created successfully!!",
      data: result.rows[0], // to show only the inserted data in postman or client
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "500: Internal Server Error",
      error: error,
    });
  }
});

//* Get all users using the GET method (to show in print or view in postman or client): 03
app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT * FROM users;
      `);
    // console.log("result:", result.rows[0]); // show only the inserted data in console
    return res.status(200).json({
      success: true,
      message: "Users retrieved successfully!!",
      data: result.rows, // to show all the data in postman or client
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "500: Internal Server Error",
      error: error,
    });
  }
});

//* Get a singleuser by ID using the GET method */ :04
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // destructureing : to get the id from the request parameters
    const result = await pool.query(
      `
      SELECT * FROM users WHERE id = $1;

      `,
      [id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: `user id: ${id} not found to show!!`,
      });
    }
    // console.log("", result.rows[0]); // show only the inserted data in console
    return res.status(200).json({
      success: true,
      message: "single User retrieved successfully!!",
      data: result.rows[0], // to show only the single user data in postman or client
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "500: Internal Server Error",
      error: error,
    });
  }
});

//* Update a user by ID using the PUT method */ :05
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // destructureing : to get the id from the request parameters
    const { name, age, password, is_active } = req.body; // destructuring data from req.body
    const result = await pool.query(
      `
      UPDATE users 
      SET 
        name = COALESCE($1, name), 
        age = COALESCE($2, age), 
        password = COALESCE($3, password), 
        is_active = COALESCE($4, is_active) 
      WHERE id = $5 
      RETURNING *;
      `,
      [name ?? null, age ?? null, password ?? null, is_active ?? null, id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: `user id:${id} not found!! to update`,
      });
    }
    return res.status(200).json({
      success: true,
      message: "user updated successfully!!",
      data: result.rows[0],
    });
    // console.log("result:", result.rows[0]); // show only the updated data in console
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "500: Internal Server Error",
      error: error,
    });
  }
});

//* Delete a user by ID using the DELETE method */ :06
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // destructureing : to get the id from the request parameters
    const result = await pool.query(
      `
      DELETE FROM users WHERE id = $1 RETURNING *;
      `,
      [id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: `user id:${id} not found!! to delete`,
      });
    }
    return res.status(200).json({
      success: true,
      message: "user deleted successfully!!",
      data: result.rows[0],
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message || "500: Internal Server Error",
      error: error,
    });
  }
});

app.listen(port, () => {
  console.log(`Welcome! Express Server is running on http://localhost:${port}`);
});
