import bcrypt from "bcrypt";
import { env } from "../../../config/env.service.js";
export const hashData = async (data) => {
  const hadhedData = await bcrypt.hash(data, Number(env.salt_rounds));
  return hadhedData;
};

export const compareData = async (plane, cypherPlane) => {
  const isValid = await bcrypt.compare(plane, cypherPlane);
  return isValid;
};
