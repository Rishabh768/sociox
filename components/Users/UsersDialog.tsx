"use client";
import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import FollowButton from "./FollowButton";
import { Skeleton } from "../ui/skeleton";

type User = {
  followeeId: {
    _id: string;
    username: string;
  };
  followerId: {
    _id: string;
    username: string;
  };
};

const UsersDialog = ({
  title,
  children,
  type
}: {
  title: string;
  children: React.ReactNode;
  type: "followers" | "followings";
}) => {
  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    if (!open) return;
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/user/ids?type=${type}`, {
          credentials: "include",
        });
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [open]);
  return (
    <Dialog onOpenChange={setOpen} >
      <DialogTrigger className="cursor-pointer">{children}</DialogTrigger>
      <DialogContent  showCloseButton={false} className="w-96">
        <h2 className="font-semibold mb-2">{title}</h2>

        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b"
              >
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-16" />
              </div>
            ))}
          </div>
        ) : users.length > 0 ? (
          users.map((user) => (
            <div
              key={user?.followeeId._id}
              className="flex border-b justify-between items-center py-2"
            >
              <span>{user?.followeeId.username}</span>
              <FollowButton followeeId={user?.followeeId._id} />
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No users found.</p>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default UsersDialog;
