import express from "express";
import { env } from "./config/env.service.js";
import { databaseConnetion } from "./database/connection.js";
import {
  catchErrors,
  notFoundError,
} from "./common/responce/error.responce.js";
import { successResponce } from "./common/responce/success.responce.js";
import authRouter from "./module/auth/auth.controller.js";
import userRouter from "./module/user/user.controller.js";
import { fileURLToPath } from "url";
import { log } from "console";
import path from "path";
export const bootstrap = () => {
  const app = express();
  databaseConnetion();
  app.use(express.json());
  const __fileName = fileURLToPath(import.meta.url);
  const __direName = path.dirname(__fileName);
  app.use("/uploads", express.static(path.join(__direName, "../uploads")));
  app.use(authRouter);
  app.use(userRouter);
  app.listen(env.port, () =>
    console.log(`server is runing on port ${env.port}`),
  );
  app.use("/*dummy", () => {
    return notFoundError({ message: "Page not found" });
  });
  app.use(catchErrors);
};
