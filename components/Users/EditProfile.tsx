"use client";
import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { toast } from "sonner";


const fetchUser = async (username:string) => {
    try {
        const res = await fetch(`/api/user/${username}`);
        const user = await res.json();
        return user;
    } catch (error) {
        console.log("Error fetching user:", error);
        toast.error("Failed to load user profile");
    }};

const EditProfile = ({ username, open, setOpenChange }: any) => {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      username: "",
      email: "",
      avatar: "",
    },
  });

  const [imagePreview, setImagePreview] = useState("/placeholder.png");

  useEffect(() => {
    const loadUser = async () => {
      const user = await fetchUser(username as string);
      reset({
        username: user.username,
        email: user.email,
        avatar: user.avatar,
      });
      setImagePreview(user.avatar || "/placeholder.png");
    };
    loadUser();
  }, [reset]);

  interface EditProfileFormData {
    username: string;
    email: string;
    avatar: string;
  }

  const onSubmit = (data: EditProfileFormData) => {
    console.log("Updated Profile:", data);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };
  console.log(setOpenChange, "open state in edit profile");

  return (
    <Dialog open={open}  onOpenChange={setOpenChange}>
      <DialogContent>
        <DialogTitle>Edit Profile</DialogTitle>
        <div>
          <div className="flex justify-center mb-4">
            <Label htmlFor="image-upload" className="cursor-pointer">
              <img
                src={imagePreview}
                alt="profile"
                className="w-20 h-20 object-contain rounded-full mb-4"
              />
            </Label>
            <Input
              type="file"
              id="image-upload"
              accept="image/*"
              className="hidden"
              {...register("avatar")}
              onChange={handleImageChange}
            />
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <Label className="block text-sm font-medium mb-2">Username</Label>
              <Input
                type="text"
                className="w-full p-2 border rounded"
                placeholder="Enter your username"
                {...register("username")}
              />
            </div>
            <div className="mb-4">
              <Label className="block text-sm font-medium mb-2">Email</Label>
              <Input
                type="email"
                className="w-full p-2 border rounded"
                placeholder="Enter your email"
                {...register("email")}
                disabled
              />
            </div>

            <Button type="submit" className="py-2 px-4 rounded">
              Save Changes
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfile;
