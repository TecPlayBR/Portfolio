import express from "express";
import { configureApiApp } from "./server/app";

const app = express();
let initialization: ReturnType<typeof configureApiApp> | undefined;

app.use((req, res, next) => {
  if (
    process.env.VERCEL === "1" &&
    req.path.startsWith("/api") &&
    !["GET", "HEAD", "OPTIONS"].includes(req.method)
  ) {
    res.setHeader("Allow", "GET, HEAD, OPTIONS");
    res.status(405).json({ message: "Portfolio API is read-only in production" });
    return;
  }

  initialization ??= configureApiApp(app);
  void initialization.then(() => next(), next);
});

app.use(express.static("public"));

export default app;
