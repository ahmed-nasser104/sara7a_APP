import { Router } from "express";
import { successResponce } from "../../common/responce/success.responce.js";
import { AccessToken, getUser, login, signUp } from "./auth.service.js";
import { auth } from "../../common/middleware/auth.js";
const router = Router();

router.get("/auth/user", auth, async (req, res) => {
  const user = await getUser(req.user.id);
  successResponce({
    res,
    status: 200,
    message: "User founded",
    data: user,
  });
});

router.post("/auth/sign-up", async (req, res) => {
  const signUpUser = await signUp(req.body);
  successResponce({
    res,
    status: 201,
    message: "User added successfully",
    data: signUpUser,
  });
});

router.post("/auth/login", async (req, res) => {
  const host = req.get("host");
  const loginedUser = await login(req.body, host);
  successResponce({
    res,
    status: 200,
    message: "loged in succcessfully",
    data: loginedUser,
  });
});

router.get("/auth/refresh-token", async (req, res) => {
  const { authorization } = req.headers;
  const host = req.get("host");
  const refreshToken = await AccessToken(authorization, host);
  successResponce({
    res,
    status: 200,
    message: "new token generated",
    data: refreshToken,
  });
});
export default router;
