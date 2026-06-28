import { Router } from "express";

import { auth } from "../../common/middleware/auth.js";
import { successResponce } from "../../common/responce/success.responce.js";
import { addPhoto, deleteUser, getUser, updateUser } from "./user.service.js";
import { validation } from "../../common/middleware/validation.js";
import { passwordSchema } from "./user.validation.js";
import { uploadImage } from "../../common/middleware/multer.js";
const router = Router();
router.get("/user", auth, async (req, res) => {
  const user = await getUser(req.user.id);
  successResponce({ res, message: "User founded", data: user });
});

router.patch(
  "/user/photo",
  auth,
  uploadImage().single("test"),
  async (req, res) => {
    const coverPhoto = req.file;
    console.log(coverPhoto);

    const user = await addPhoto(req.user.id, coverPhoto);
    successResponce({
      res,
      status: 201,
      message: "cover photo created ${✔}",
      data: user,
    });
  },
);

router.put(
  "/user/password",
  validation(passwordSchema),
  auth,
  async (req, res) => {
    const user = await updateUser(req.user.id, req.body);
    successResponce({ res, message: "User Updated", data: user });
  },
);

router.delete("/user", auth, async (req, res) => {
  const user = await deleteUser(req.user.id);
  successResponce({ res, message: "User deleted", data: user });
});
export default router;
