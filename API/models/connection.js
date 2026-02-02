import mongoose from "mongoose";

const url ="mongodb://localhost:27017/blogers"; 

mongoose.connect(url);

console.log("database connected successfully");