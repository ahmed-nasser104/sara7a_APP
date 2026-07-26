import {
  badRequestError,
  notFoundError,
} from "../../common/responce/error.responce.js";
import { env } from "../../config/env.service.js";
import { messageModel } from "../../database/model/message.model.js";
import { userModel } from "../../database/model/user.model.js";
import sharp from "sharp";
export const getAllMessages = async (userId) => {
  const messages = await messageModel.find({ receiver: userId });
  if (messages.length == 0) {
    return notFoundError({ message: "No Messages Found" });
  }
  return messages;
};

export const sendMessage = async (receiver, data, image) => {
  const { content } = data;
  console.log(image);
  const isvalidReceiver = await userModel.findOne({ _id: receiver });
  if (!isvalidReceiver) {
    return notFoundError({ message: "there is no username like this" });
  }
  await sharp(image.path).png().toFile(`uploads/${image.filename}.png`);
  const imagePath = `${env.server_url}/uploads/${image.filename}.png`;
  const messages = await messageModel.create({
    receiver,
    content,
    photo: imagePath,
  });
  if (!messages) {
    return badRequestError({ message: "error happens in sending messages" });
  }
  return messages;
};

export const deletedMessage = async (userId, messageId) => {
  const message = await messageModel.findOne({
    _id: messageId,
    receiver: userId,
  });

  const deletedMessage = await messageModel.deleteOne({
    _id: messageId,
    receiver: userId,
  });
  if (deletedMessage.deletedCount === 0) {
    return notFoundError({ message: "message not found or not owned by user" });
  }
  return message;
};
