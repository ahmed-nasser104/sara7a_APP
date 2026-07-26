import { Router } from "express";
import { auth } from "../../common/middleware/auth.js";
import {
  deletedMessage,
  getAllMessages,
  sendMessage,
} from "./message.service.js";
import { successResponce } from "../../common/responce/success.responce.js";
import { messageValidation } from "./message.validation.js";
import { validation } from "../../common/middleware/validation.js";
import { uploadImage } from "../../common/middleware/multer.js";
const router = Router();
router.get("/message", auth, async (req, res) => {
  const messages = await getAllMessages(req.user.id);
  return successResponce({ res, messages: "messages", data: messages });
});

router.post(
  "/message/:receiver",
  uploadImage().single("image"),
  validation(messageValidation),
  async (req, res) => {
    const { receiver } = req.params;

    const image = req.file;
    const userMessage = await sendMessage(receiver, req.body, image);
    return successResponce({
      res,
      status: 201,
      messages: "message sent ",
      data: userMessage,
    });
  },
);

router.delete("/message/:id", auth, async (req, res) => {
  const { id } = req.params;
  const user = req.user.id;
  const message = await deletedMessage(user, id);
});
export default router;
