import express, { type Application, Request, Response } from "express";

const app: Application = express();

//create root route for browser
app.get("/", (req: Request, res: Response) => {
  res.send("Express server is running on browser");
});

export default app;
