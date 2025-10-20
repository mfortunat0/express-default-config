import { Application } from "express";
import express, { NextFunction, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import cors from "cors";
import compression from "compression";
import helmet from "helmet";
import { setupMorgan } from "./setupMorgan";
import logger from "./setupPino";

export const setupMiddlewares = ({ app }: { app: Application }) => {
  app.use(helmet());
  app.use(compression());
  app.use(cors({ origin: true }));
  app.use(
    setupMorgan({
      fileName: "routes",
    })
  );
  app.use(express.json({ limit: "10kb" }));
  app.use(
    express.urlencoded({
      extended: true,
    })
  );
  app.use((_: Request, res: Response, next: NextFunction) => {
    res.set("Cache-Control", "public, max-age=300");
    next();
  });

  app.use((req: Request, _: Response, next: NextFunction) => {
    logger.info(`${req.method} ${req.url} ${JSON.stringify(req.body)}`);
    next();
  });

  app.use(
    rateLimit({
      windowMs: 2 * 60 * 1000,
      max: 1000,
    })
  );
};
