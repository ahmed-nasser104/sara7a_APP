import mongoose from "mongoose";
const users = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    username: {
      type: String,
      required: function () {
        return this.proivider === "system";
      },
      unique: true,
      trim: true,
      lowercase: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: function () {
        return this.proivider === "system";
      },
    },

    profilePic: {
      type: String,
      default: "",
    },
    role: {
      type: Number,
      default: 0,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    proivider: {
      type: String,
      enum: ["google", "system"],
      default: "system",
    },
  },
  {
    timestamps: true,
  },
);

export const userModel = mongoose.model("user", users);
