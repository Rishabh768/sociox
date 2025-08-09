import mongoose from "mongoose";

export interface IUser {
  _id:mongoose.Schema.Types.ObjectId;
  username: string;
  email: string;
  password?: string;
  followers?: mongoose.Schema.Types.ObjectId[];
  posts?: mongoose.Schema.Types.ObjectId[];
  followings?: mongoose.Schema.Types.ObjectId[];
  avatar?: string;
  providerId?:string;
  postCount?:number;
}

const UserSchema = new mongoose.Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      unique:true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      minlength: 4,
      select: false
    },
    followings: {
      type:Number,
      default:0
    },
    followers:{
      type:Number,
      default:0
    },
    postCount:{
      type:Number,
      default:0
    },
    avatar: {
      type: String,
    },
    providerId:{
      type:String
    }
  },
  {
    timestamps: true, 
  }
);

const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
