import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const options = [
  { label: "Report", className: "text-red-500 font-semibold" },
  { label: "Unfollow", className: "text-red-500" },
  { label: "Go to post" },
  { label: "Share to..." },
  { label: "Copy link" },
  { label: "About this account" },

];

const DialogBtn = ( {id, children }: { children: React.ReactNode,id:string }) => {
  return (
    <Dialog>
      <DialogTrigger className="cursor-pointer">{children}</DialogTrigger>
      <DialogContent showCloseButton={false}
        className="max-w-[90vw] w-[350px] p-0 rounded-xl overflow-hidden bg-[#1c1c1c] text-white"
      >
        <ul className="flex flex-col divide-y divide-gray-700">
          {options.map((option, index) => (
            <li
              key={index}
              className={`text-center py-3 text-sm cursor-pointer hover:bg-[#333] ${
                option.className || ""
              }`}
            ><button>{option.label}</button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
};

export default DialogBtn;
