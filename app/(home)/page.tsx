import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";

import PostContainer from "@/components/Posts/PostContainer";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
   
  if (!session) {
    redirect("/login");
  }
  
  return (
    <section className="w-full flex md:pl-[200px] justify-between box-border">
      <PostContainer/>
    </section>
  );
}
