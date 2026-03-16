import mongoose from "mongoose";

const goalSchema = new mongoose.Schema({
  title: String,
  description: String,
  completed: {
    type: Boolean,
    default: false
  }
});

export default mongoose.model("Goal", goalSchema);