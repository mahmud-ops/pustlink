import express, {
  type Application,
  type Request,
  type Response,
} from "express";

const app: Application = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

export default app;