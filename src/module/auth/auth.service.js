import {
  badRequestError,
  conflictError,
  notFoundError,
} from "../../common/responce/error.responce.js";
import { sendEmails } from "../../common/utils/email.js";
import {
  compareData,
  hashData,
} from "../../common/utils/security/encryption.js";
import {
  generateNewAccessToken,
  genereateToken,
} from "../../common/utils/token.js";
import { userModel } from "../../database/model/user.model.js";
import joi from "joi";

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
  const otp = Math.floor(100000 + Math.random() * 900000);

  const hashedPassword = await hashData(password);
  const user = await userModel.create({
    fullName,
    username,
    email,
    password: hashedPassword,
    otp,
  });

  await sendEmails({
    to: email,
    subject: "Welcome to our app",
    html: `<h1> verify your account : ${otp} </h1>`,
  });
  return user;
};

export const verifyAccount = async (data) => {
  const { otp, email } = data;
  const isVailid = await userModel.findOne({ email });
  if (!isVailid) {
    return notFoundError({ message: "User not found" });
  }
  if (isVailid.otp != otp) {
    return badRequestError({ message: "invalid otp" });
  }
  isVailid.isVerified = true;
  isVailid.otp = null;
  await isVailid.save();
  return isVailid;
};

export const login = async (data, host) => {
  const { email, password } = data;
  const isExist = await userModel.findOne({ email });
  if (!isExist) {
    return notFoundError({ message: "Email Not Found" });
  }
  const isValid = await compareData(password, isExist.password);
  if (!isValid) {
    return badRequestError({
      message: "Password is incorrect",
    });
  }
  if (!isExist.isVerified) {
    return badRequestError({
      message: "Account is not verified",
    });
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
