import {
  badRequestError,
  conflictError,
  notFoundError,
} from "../../common/responce/error.responce.js";
import {
  compareData,
  hashData,
} from "../../common/utils/security/encryption.js";
import {
  generateNewAccessToken,
  genereateToken,
} from "../../common/utils/token.js";
import { userModel } from "../../database/model/user.model.js";

export const getUser = async (id) => {
  const user = await userModel.findById(id);
  if (!user) {
    return notFoundError({ message: "User Not Found" });
  }
  return user;
};

export const signUp = async (data) => {
  const { fullName, username, email, password } = data;
  const activeEmail = await userModel.findOne({ email });
  const activeUsername = await userModel.findOne({ username });
  if (activeUsername) {
    return conflictError({ message: "Username already taken" });
  }
  if (activeEmail) {
    return conflictError({ message: "Email already exist" });
  }
  const hashedPassword = await hashData(password);
  const user = await userModel.create({
    fullName,
    username,
    email,
    password: hashedPassword,
  });
  return user;
};

export const login = async (data, host) => {
  const { email, password } = data;
  const isExist = await userModel.findOne({ email });
  if (!isExist) {
    return notFoundError({ message: "Email Not Found" });
  }
  const isValid = await compareData(password, isExist.password);
  if (!isValid) {
    return badRequestError({ message: "password is incorrect" });
  }
  const tokens = genereateToken(isExist._id, host, isExist.role);
  if (!tokens) {
    return badRequestError({ message: "invalid token" });
  }
  return { tokens, user: isExist };
};

export const AccessToken = async (token, host) => {
  const returnTokens = await generateNewAccessToken(token, host);
  return returnTokens;
};
