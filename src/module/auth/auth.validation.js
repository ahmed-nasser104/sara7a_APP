import joi from "joi";
export const signUpValidationShema = joi.object({
  fullName: joi
    .string()
    .required()
    .min(3)
    .max(50)
    .pattern(/^[a-zA-Z\u0600-\u06FF\s]+$/),
  username: joi.string().required().trim().alphanum().min(3).max(20),
  email: joi.string().required().trim().lowercase(),
  password: joi
    .string()
    .required()
    .pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-])[A-Za-z\d@$!%*?&.#_-]+$/,
    ),
});

export const loginValidationShema = joi.object({
  email: joi.string().required().trim().lowercase(),
  password: joi
    .string()
    .required()
    .pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-])[A-Za-z\d@$!%*?&.#_-]+$/,
    ),
});
