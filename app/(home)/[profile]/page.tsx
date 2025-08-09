import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import UsersDialog from "@/components/Users/UsersDialog";
import Link from "next/link";
import FollowButton from "@/components/Users/FollowButton";
import ProfilePosts from "@/components/ProfilePosts";
import { toast } from "sonner";

import ProfileEditButton from "@/components/Users/ProfileEditButton";
import EditProfile from "@/components/Users/EditProfile";

const Page = async ({ params }: { params: { profile: string } }) => {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  const { profile } = await params;

 try {
   const res = await fetch(`${process.env.BASE_URL}/api/user/${profile}`);
 
   if (!res.ok) {
     throw new Error("Failed to fetch user");
   }
   const user = await res.json();

   return (
    <div className="w-2/3 mx-auto">
      <div className="flex items-center gap-25 mt-8">
        <div className="w-40 border-3 border-primary relative rounded-full overflow-hidden h-40">
          <Image
            className="w-full object-cover"
            src={user?.avatar || "/placeholder.png"}
            alt="profile"
            fill
          />
        </div>

        <div className="flex flex-col gap-y-6 ">
          <div className="flex gap-3 items-center">
            <div className="font-semibold text-xl">{user?.username}</div>
            {session.user.id === user._id ? (
             <ProfileEditButton profile={profile}/>
            ) : (
              <FollowButton />
            )}
          </div>
          <div className="flex gap-3">
            <div>
              {user?.postCount} <span>Posts</span>
            </div>
            <div>
              {user.followers}{" "}
              <UsersDialog title="Followers" type="followers">
                <span>Followers</span>
              </UsersDialog>
            </div>
            <div>
              {user.followings}{" "}
              <UsersDialog title="Followings" type="followings">
                <span>Followings</span>
              </UsersDialog>
            </div>
          </div>
          <h1 className="text-sm font-semibold">{user?.email}</h1>
        </div>
      </div>
      <hr className="mt-10" />
      <ProfilePosts />
     
    </div>
  );

 } catch (error) {
   console.error("Error fetching user:", error);
   toast.error("Failed to load user profile"); 
 }

};

  

export default Page;
