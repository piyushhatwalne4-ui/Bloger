import '../models/connection.js';
import userSchemaModel from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import rs from 'randomstring';

export const save = async(req,res)=>{
   //console.log("hi");
   try{ 
      const lastObject = await userSchemaModel.findOne().sort({ _id: -1 });
      let _id = 1;
      if (lastObject) {
        _id = lastObject._id + 1;
      }
    const userDetail = {...req.body,"_id":_id,"role":"user","status":0,"info":Date()};
     //console.log(userDetail);
     await userSchemaModel.create(userDetail);
    res.status(200).json({"resullt":"user register successfully"});
 }
 catch(err)
 {
    console.log(err);
    res.status(500).json({"resullt":"user not register successfully"});
    
}

}

export const fetch =async(req,res)=>{
   console.log("Fetach Api Called");
   try{
   let condition=req.query;
   //console.log(condition);
   let userList = await userSchemaModel.find(condition);
   //console.log(userList);
   if(userList.length>0)
   {
      res.status(201).json(userList);
   }  
   else
   {
      res.status(404).json({"res":"resource not found"});
   }
}
catch(err)
{
   console.log(err);
   res.status(500).json({"res":"server error"});
}  
   
}

export const update = async(req,res)=>{
try
{
   let condition = req.query;
   let updateDetails = req.body;
   let user = await userSchemaModel.findOne(condition);
   //console.log(updateDetails);
    if(user)
    {
        let updateUser=await userSchemaModel.updateOne(condition,{$set:updateDetails});
        // console.log(updateUser);
        if(updateUser.modifiedCount>0)
        {
         res.status(200).json({"res":"user updated successfully"});
        }
        else
        {
         res.status(200).json({"res":"user not updated successfully"});
        }

    } 
    else
    {
      res.status(404).json({"res":"resource not found"});
    }
    
}
catch(err)
{
   console.log(err);
   res.status(500).json({"result":"server error"});
}

}

export const deleteUser =async(req,res)=>{
   try
   {
      let user = await userSchemaModel.findOne(req.query);
      if(user)
      {
        let deleteUser = await userSchemaModel.deleteOne(req.query);
        if(deleteUser)
        {
         res.status(200).json({"res":"user deleted successfully"});
        }
        else
        {
         res.status(404).json({"res":"user not deleted successfully"});
        } 
      }  
      else
      {
         res.status(404).json({"res":"resource not found"});
      } 
   }
   catch(err)
   {
      console.log(err);
      res.status(500).json({"result":"server error"});
   }
}

export const login = async (req,res)=>{
   //console.log("login ");
   try{
   //console.log("login ");
   let userDetail = {...req.body,"status":1};
   //console.log(userDetail);
   let userList = await userSchemaModel.find(userDetail);
   //console.log(userList);
   if(userList.length>0)
   {
      const payload = {"email":userList[0].email} 
      const key = rs.generate();
      const token = jwt.sign(payload,key);
     // console.log(token);
      res.status(200).json({"token":token,"userList":userList[0]});
   }  
   else
   {
      res.status(404).json({"msg":"login unsuccesfull,useDetail not matched"});
   }
 }
 catch(err)
 {
   res.status(500).json({"msg":"login unsucessfull,server error"});
 } 
}

