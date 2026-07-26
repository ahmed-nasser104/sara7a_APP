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
import messageRouter from "./module/message/message.controller.js";
import { fileURLToPath } from "url";
import { log } from "console";
import path from "path";
import { redisConnection } from "./database/redis/redis.js";
import { set } from "./database/redis/redis.service.js";
import cors from "cors";
export const bootstrap = async () => {
  const app = express();
  app.use(
    cors({
      origin: "*",
    }),
  );
  databaseConnetion();
  await redisConnection();
  await set({ key: "age", value: 20, ttl: 50 });
  app.use(express.json());
  const __fileName = fileURLToPath(import.meta.url);
  const __direName = path.dirname(__fileName);
  app.use("/uploads", express.static(path.join(__direName, "../uploads")));
  app.use(authRouter);
  app.use(userRouter);
  app.use(messageRouter);
  app.listen(env.port, () =>
    console.log(`server is runing on port ${env.port}`),
  );
  app.use("/*dummy", () => {
    return notFoundError({ message: "Page not found" });
  });
  app.use(catchErrors);
};
