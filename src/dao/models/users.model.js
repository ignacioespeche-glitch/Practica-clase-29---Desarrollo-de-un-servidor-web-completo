import mongoose from "mongoose";

const usersSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: {
    type: String,
    default: "user"
  },
  orders: {
    type: Array,
    default: []
  }
});

export const usersModel = mongoose.model("users", usersSchema);
