import mongoose from "mongoose";

const ordersSchema = new mongoose.Schema({
  number: Number,
  business: String,
  user: String,
  products: Array,
  totalPrice: Number
});

export const ordersModel = mongoose.model("orders", ordersSchema);
