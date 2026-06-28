import joi from "joi";
import { badRequestError } from "../responce/error.responce.js";
export const validation = (schema) => {
  return (req, res, next) => {
    const { value, error } = schema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      return badRequestError({ message: "validation error", extra: error });
    }
    next();
  };
};
