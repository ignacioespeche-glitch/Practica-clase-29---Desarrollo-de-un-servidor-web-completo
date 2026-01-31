import mongoose from "mongoose";

const businessSchema = new mongoose.Schema({
  name: String,
  products: {
    type: Array,
    default: []
  }
});

export const businessModel = mongoose.model("business", businessSchema);
