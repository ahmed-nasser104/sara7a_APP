import {
  badRequestError,
  conflictError,
  notFoundError,
} from "../../common/responce/error.responce.js";
import {
  compareData,
  hashData,
} from "../../common/utils/security/encryption.js";
import { env } from "../../config/env.service.js";
import { userModel } from "../../database/model/user.model.js";

export const getUser = async (id) => {
  const user = await userModel.findById(id);
  if (!user) {
    return notFoundError({ message: "User Not Found" });
  }
  return user;
};

export const addPhoto = async (userId, file) => {
  const user = await userModel.findOne({ _id: userId });
  if (!user) {
    return notFoundError({ message: "User not found" });
  }
  if (file) {
    let coverPhoto = `${env.server_url}/${file.path}`;
    const userPic = await userModel.findByIdAndUpdate(
      { _id: userId },
      {
        profilePic: coverPhoto,
      },
      { new: true },
    );
  }
  return user;
};

export const updateUser = async (userId, data) => {
  const { password, newPassword } = data;
  const user = await userModel.findById(userId);
  if (!user) {
    return notFoundError({ message: "User not found" });
  }
  if (!password || !newPassword) {
    return badRequestError({
      message: "Password and newPassword are required",
    });
  }
  if (password && newPassword) {
    const isValidPassword = await compareData(password, user.password);
    if (!isValidPassword) {
      return badRequestError({ message: "Password is incorrect" });
    }
    const stopConflict = await compareData(newPassword, user.password);
    if (stopConflict) {
      return conflictError({
        message: "can't change password to the same password !",
      });
    }
    const newHashedPassword = await hashData(newPassword);
    const userEdit = await userModel.findByIdAndUpdate(
      userId,
      {
        password: newHashedPassword,
      },
      { new: true },
    );
    return userEdit;
  }
};

export const deleteUser = async (userId) => {
  const user = await userModel.deleteOne({ _id: userId });
  if (user.deletedCount == 0) {
    return notFoundError({ message: "User not found" });
  }
};
