import mongoose from "mongoose";
const messages = new mongoose.Schema(
  {
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    content: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    answer: {
      type: String,
      default: "",
    },
    photo: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

export const messageModel = mongoose.model("message", messages);
