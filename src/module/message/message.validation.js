import joi from "joi";
export const messageValidation = joi.object({
  content: joi.string().trim().min(1).max(1000).required(),
});
