import mongoose from "mongoose";
import { env } from "../config/env.service.js";
export const databaseConnetion = () => {
  mongoose
    .connect(env.mongo_url)
    .then(() => console.log("database is runing"))
    .catch((err) => console.log("error happens in " + err));
};
