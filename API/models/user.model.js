import mongoose from "mongoose";

const userschema = mongoose.Schema({
  
    _id:Number,
        name:{
        type:String,
        required:[true,"name is required"],
        trim:true,
        lowercase:true
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"password is required"],
        trim:true,
    },
   address:{
        type:String,
        required:[true,"address is required"],
        trim:true,
        lowercase:true
    },
    mobile:{
        type:String,
        required:[true,"mobile is required"],
        trim:true,
    },
    city:{
        type:String,
        required:[true,"City is required"],
        trim:true,
    },
    gender:{
        type:String,
        required:[true,"gender is required"],
        trim:true,
    },
    role:String,
    status:Number,
    info:String  
});

const userSchemaModel = mongoose.model("user_collections",userschema);

export default userSchemaModel;