import mongoose from "mongoose";

const blogschema = mongoose.Schema({
    _id:Number,
    title:{
    type:String,
    required:[true,"Title is required"],
  },
  description:{
    type:String,
    required:[true,"Description is required"],
},
image:{
    type:String,
    required:[true,"Image is required"],
},
category:{
    type:String,
    required:[true,"Category is required"],
},
likes: [
    {
      userId: String
    }
  ],
  
  comments: [
    {
      userId: String,
      name: String,
      text: String,
      date: {
        type: Date,
        default: Date.now
      }
    }
  ],
info:String
});

const blogSchemaModel = mongoose.model("blog_collections",blogschema);

export default blogSchemaModel;