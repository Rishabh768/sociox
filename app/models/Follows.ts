import mongoose from 'mongoose'

const followSchema=new mongoose.Schema({
    followerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    followeeId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
})

const Follows=mongoose.models.Follow || mongoose.model("Follow",followSchema)

export default Follows