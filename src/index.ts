import "dotenv/config";
import express, { ErrorRequestHandler, Request, Response } from "express";
import { setupMiddlewares } from "./utils/setupMiddlewares";

const app = express();
const port = process.env.PORT || 8000;

setupMiddlewares({
  app,
});

app.get("/health", (_, res) => {
  res.json({ status: "Ok" });
});

app.use((error: ErrorRequestHandler, _: Request, res: Response) => {
  console.error(error);
  res.status(500).json({ error });
});

app.listen(port, () => console.log(`Server running on port ${port}`));
