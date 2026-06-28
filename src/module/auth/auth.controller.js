import { Router } from "express";
import { successResponce } from "../../common/responce/success.responce.js";
import { AccessToken, login, signUp, verifyAccount } from "./auth.service.js";
import { auth } from "../../common/middleware/auth.js";
import { validation } from "../../common/middleware/validation.js";
import {
  loginValidationShema,
  signUpValidationShema,
} from "./auth.validation.js";
const router = Router();

router.post(
  "/auth/sign-up",
  validation(signUpValidationShema),
  async (req, res) => {
    const signUpUser = await signUp(req.body);
    successResponce({
      res,
      status: 201,
      message: "User added successfully",
      data: signUpUser,
    });
  },
);

router.post("/auth/verify", async (req, res) => {
  const user = await verifyAccount(req.body);
  successResponce({
    res,
    message: "User verified successfully",
    data: user,
  });
});

router.post(
  "/auth/login",
  validation(loginValidationShema),
  async (req, res) => {
    const host = req.get("host");
    const loginedUser = await login(req.body, host);
    successResponce({
      res,
      message: "loged in succcessfully",
      data: loginedUser,
    });
  },
);

router.get("/auth/refresh-token", async (req, res) => {
  const { authorization } = req.headers;
  const host = req.get("host");
  const refreshToken = await AccessToken(authorization, host);
  successResponce({ res, message: "new token generated", data: refreshToken });
});
export default router;
