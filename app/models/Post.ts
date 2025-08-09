import mongoose from "mongoose";

export interface IPost {
  _id:mongoose.Schema.Types.ObjectId;
  userId: mongoose.Schema.Types.ObjectId;
  imageUrl: string;
  caption?: string;
  likes?: number;
  createdAt?: Date;
}

const postSchema = new mongoose.Schema<IPost>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    caption: {
      type: String,
    },
    likes: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false }, 
  }
);

const Post = mongoose.models.Post || mongoose.model("Post", postSchema);
export default Post;
