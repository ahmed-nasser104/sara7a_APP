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
import { del, get, set } from "../../database/redis/redis.service.js";
import { OAuth2Client } from "google-auth-library";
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
  const heashedOtp = await hashData(otp.toString());
  const hashedPassword = await hashData(password);
  const user = await userModel.create({
    fullName,
    username,
    email,
    password: hashedPassword,
  });
  await set({ key: `otp:${user._id}`, value: heashedOtp, ttl: 60 * 5 });
  await sendEmails({
    to: email,
    subject: "Welcome to our app",
    html: `<h1> verify your account : ${otp} </h1>`,
  });
  return user;
};

export const signUpWithGoogle = async (tokenId, clientId) => {
  const client = new OAuth2Client();
  const ticket = await client.verifyIdToken({
    idToken: tokenId,
    audience: clientId,
  });
  const payload = ticket.getPayload();
  if (!payload.email_verified) {
    return badRequestError({ message: "email not verified" });
  }
  console.log(payload);

  const { email, name } = payload;
  const isExist = await userModel.findOne({ email });
  if (isExist) {
    return conflictError({ message: "email already exist" });
  }
  const addedUser = await userModel.create({
    fullName: name,
    email,
    isVerified: true,
    proivider: "google",
  });
  if (addedUser) {
    return addedUser;
  } else {
    return badRequestError({ message: "failed to login" });
  }
};

export const verifyAccount = async (data) => {
  const { otp, email } = data;
  console.log(otp);

  const isVailid = await userModel.findOne({ email });
  console.log(isVailid);

  if (!isVailid) {
    return notFoundError({ message: "User not found" });
  }
  if (isVailid.isVerified) {
    return badRequestError({ message: "user already verified" });
  }
  const hashedOtp = await get(`otp:${isVailid._id}`);
  const isValidOtp = await compareData(otp, hashedOtp);
  console.log("otp:", otp);
  console.log("hashedOtp:", hashedOtp);
  if (!isValidOtp) {
    return badRequestError({ message: "invalid otp" });
  }
  isVailid.isVerified = true;
  await del(`otp:${isVailid._id}`);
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
