import Follows from "@/app/models/Follows";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  let users;

  if (type === "followers") {
    // Users who follow the current user
    users = await Follows.find({ followeeId: session.user.id }).populate(
      "followerId",
      "_id username"
    );
    users = users.map((entry) => ({
      followeeId: entry.followerId,
    }));
  } else {
    // Default: users the current user is following
    users = await Follows.find({ followerId: session.user.id }).populate(
      "followeeId",
      "_id username"
    );
  }

  return NextResponse.json(users);
}
