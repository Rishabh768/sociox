import Like from "@/app/models/Like";
import Post from "@/app/models/Post";
import { connectDB } from "@/lib/database";


export async function POST(req: Request) {
  await connectDB();
  const { userId, postId } = await req.json();

  const existing = await Like.findOne({ userId, postId });

  if (existing) {
    await Like.deleteOne({ _id: existing._id });
    await Post.findByIdAndUpdate(postId,{$inc: {likes:-1}})
    return Response.json({ message: "Unliked", liked: false });
  } else {
    await Like.create({ userId, postId });
    await Post.findByIdAndUpdate(postId,{$inc: {likes:1}})
    return Response.json({ message: "Liked", liked: true });
  }
}
