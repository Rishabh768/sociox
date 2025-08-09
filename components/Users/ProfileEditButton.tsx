"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import EditProfile from "./EditProfile";

const ProfileEditButton = ({profile}:any) => {
    const [open, setOpen]= useState (false);

  
  return (
    <>
      <Button
        variant="ghost"
        className="py-2 px-4 rounded-sm text-sm bg-[#262626] cursor-pointer font-semibold"
        onClick={() => setOpen(true)}
      >
        Edit Profile
      </Button>
      <EditProfile open={open} setOpenChange={()=>setOpen(false)} username={profile} />
    </>
  );
};

export default ProfileEditButton;
