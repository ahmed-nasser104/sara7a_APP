import { Router } from "express";
import { successResponce } from "../../common/responce/success.responce.js";
import {
  AccessToken,
  login,
  signUp,
  signUpWithGoogle,
  verifyAccount,
} from "./auth.service.js";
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

router.post("/sing-up/mail", async (req, res) => {
  console.log(req.body);

  const tokenId = req.body.idToken;
  const clientId =
    "961847757437-khaapl2h5f1djfurl8rlsl4qo51d0m20.apps.googleusercontent.com";
  const user = await signUpWithGoogle(tokenId, clientId);
  successResponce({
    res,
    status: 201,
    message: "User signed successfully",
    data: user,
  });
});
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
