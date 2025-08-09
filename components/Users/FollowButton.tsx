"use client";

import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

interface FollowButtonProps {
  followeeId?: string;
}

const FollowButton: React.FC<FollowButtonProps> = ({ followeeId }) => {
  const { data: session, status } = useSession();
  const params = useParams();
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  const resolvedFolloweeId = followeeId || params?.profile;

  useEffect(() => {
    if (!session?.user?.id || !resolvedFolloweeId) return;

    const checkFollowing = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/user/following", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            followerId: session.user.id,
            followeeId: resolvedFolloweeId,
          }),
        });

        if (!res.ok) throw new Error("Failed to check following status");

        const { following } = await res.json();
        setIsFollowing(following);
      } catch (error) {
        console.error("Check following error:", error);
      } finally {
        setLoading(false);
      }
    };

    checkFollowing();
  }, [resolvedFolloweeId, session?.user?.id]);

  const handleFollow = async () => {
    try {
      const res = await fetch("/api/user/follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          followerId: session?.user.id,
          followeeId: resolvedFolloweeId,
        }),
      });

      if (!res.ok) throw new Error("Follow action failed");

      const { following } = await res.json();
      setIsFollowing(following);
      toast.success(following ? "Followed" : "Unfollowed");
    } catch (error) {
      console.error("Follow error:", error);
      toast.error("Something went wrong");
    }
  };

if (status === "loading" || !session?.user?.id || !resolvedFolloweeId)
  return null;

  return (
    <Button
      disabled={loading}
      className={`min-w-[90px] text-sm font-light cursor-pointer text-center justify-center 
    text-white ${
      isFollowing
        ? "bg-transparent hover:bg-destructive/80"
        : "bg-primary hover:bg-primary/80"
    }`}
      onClick={handleFollow}
    >
      {loading ? (
        <span>Loading...</span>
      ) : isFollowing ? (
        <span>Unfollow</span>
      ) : (
        <span>Follow</span>
      )}
    </Button>
  );
};

export default FollowButton;
