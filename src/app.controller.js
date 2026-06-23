import express from "express";
import { env } from "./config/env.service.js";
import { databaseConnetion } from "./database/connection.js";
import {
  catchErrors,
  notFoundError,
} from "./common/responce/error.responce.js";
import { successResponce } from "./common/responce/success.responce.js";
import userRouter from "./module/auth/auth.controller.js";
export const bootstrap = () => {
  const app = express();
  databaseConnetion();
  app.use(express.json());
  app.use(userRouter);
  app.listen(env.port, () =>
    console.log(`server is runing on port ${env.port}`),
  );
  app.use("/*dummy", () => {
    return notFoundError({ message: "Page not found" });
  });
  app.use(catchErrors);
};
