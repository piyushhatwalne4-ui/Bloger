import '../models/connection.js';
import rs from 'randomstring';
import path from 'path';
import url from 'url';
import fs from 'fs';
import blogSchemaModel from '../models/blog.model.js';

export const addBlogs = async (req,res)=>{
 try{
    const lastObject = await blogSchemaModel.findOne().sort({ _id: -1 });
    let _id = 1;
    if (lastObject) {
      _id = lastObject._id + 1;
    }
    console.log(_id);
   if(!req.files || !req.files.image)
   {
      res.status(404).json({"msg":"image not Found"});
      return;
   }
   const image = req.files.image;
   const imageName = rs.generate()+"-"+Date.now()+image.name;

  let blogDetails =  await blogSchemaModel.create({...req.body,"image":imageName,"_id":_id});
  
  const __dirname = url.fileURLToPath(new URL('.', import.meta.url));
  const uploadPath = path.join(__dirname,"../../UI/public/assets/uploads/"+imageName)

  await image.mv(uploadPath);

  res.status(200).json({"msg":"Bloag Added uccessfully!!!!"});

}
 catch(err)
 {
    console.log(err);
    res.status(500).json({"msg":"Server Error"});
 }
}

/* ================= FETCH BLOGS ================= */
export const fetchBlogs = async (req, res) => {
   try {
     //console.log("fetch api call");
     const blogs = await blogSchemaModel.find();
     //console.log(blogs); 
     if(blogs.length === 0) {
       return res.status(404).json({ msg: "No Blogs Found" });
     }
      res.status(200).json(blogs);
    } catch (err) {
     console.log(err);
     res.status(500).json({ msg: "Server Error" });
   }
 };
 
 /* ================= UPDATE BLOG ================= */
 export const updateBlogs = async (req, res) => {
   try {console.log("hi")
     const id = req.query;
     let blog = await blogSchemaModel.findOne({ _id: id });
     if (!blog) {
       return res.status(404).json({ msg: "Blog Not Found" });
     }
     let newImage = blog.image;
     // If new image uploaded
     if (req.files && req.files.image) {
       // Delete old image
       const __dirname = url.fileURLToPath(new URL('.', import.meta.url));
       const oldPath = path.join(
         __dirname,
         "../../UI/public/assets/uploads/" + blog.image
       );
       if (fs.existsSync(oldPath)) {
         fs.unlinkSync(oldPath);
       }
       // Upload new image
       const image = req.files.image;
       newImage = rs.generate() + "-" + Date.now() + image.name;
       const newPath = path.join(
         __dirname,
         "../../UI/public/assets/uploads/" + newImage
       );
       await image.mv(newPath);
     }
     // Update in DB
     await blogSchemaModel.updateOne(
       { _id: id },
       {
         ...req.body,
         image: newImage
       }
     );
     res.status(200).json({ msg: "Blog Updated Successfully" });
 
   } catch (err) {
     console.log(err);
     res.status(500).json({ msg: "Server Error" });
   }
 };
 /* ================= DELETE BLOG ================= */
 export const deleteBlogs = async (req, res) => {
   try {
     const id = req.query;
     console.log(id);
     const blog = await blogSchemaModel.findOne({ _id: id });
     if (!blog) {
       return res.status(404).json({ msg: "Blog Not Found" });
     }
     // Delete image from folder
     const __dirname = url.fileURLToPath(new URL('.', import.meta.url));
     const imagePath = path.join(
       __dirname,
       "../../UI/public/assets/uploads/" + blog.image
     );
     if (fs.existsSync(imagePath)) {
       fs.unlinkSync(imagePath);
     }
     // Delete from DB
     await blogSchemaModel.deleteOne({ _id: id });
     res.status(200).json({ msg: "Blog Deleted Successfully" });
   } catch (err) {
     console.log(err);
     res.status(500).json({ msg: "Server Error" });
   }
 };

 export const fetchBlogById = async (req, res) => {
   try {
    //console.log('hit');
    const id = req.params.id;
    //console.log(id);
    const blog = await blogSchemaModel.findOne({ _id: id });
     if (!blog) {
       return res.status(404).json({
         msg: "Blog Not Found"
       });
     }
     res.status(200).json(blog);
   } catch (err) {
     console.log(err);
     res.status(500).json({ msg: "Server Error" });
   }
} 
//---------------------like ----------------------------
export const likeBlog = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const userId = req.body.userId;
    if (!userId) {
      return res.status(401).json({
        msg: "Login Required"
      });
    }
    // Find Blog
    const blog = await blogSchemaModel.findOne({ _id: id });
    if (!blog) {
      return res.status(404).json({
        msg: "Blog Not Found"
      });
    }
    // Check if already liked
    const index = blog.likes.findIndex(
      (u) => u.userId === userId
    );
    // If liked → Unlike
    if (index !== -1) {
      blog.likes.splice(index, 1);
    }
    // If not liked → Like
    else {
      blog.likes.push({ userId });
    }
    await blog.save();
    res.status(200).json({
      msg: "Like Updated",
      likes: blog.likes.length
    });
  } catch (err) {
    console.log("Like Error:", err);
    res.status(500).json({
      msg: "Server Error"
    });
  }
};
/*----------------comment--------------------------*/
export const addComment = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { userId, name, text } = req.body;
    if (!userId) {
      return res.status(401).json({
        msg: "Login Required"
      });
    }
    if (!text || text.trim() === "") {
      return res.status(400).json({
        msg: "Comment cannot be empty"
      });
    }
    const comment = {
      userId,
      name,
      text
    };
    await blogSchemaModel.updateOne(
      { _id: id },
      { $push: { comments: comment } }
    );
    res.status(200).json({
      msg: "Comment Added Successfully"
    });
  } catch (err) {
    console.log("Comment Error:", err);
    res.status(500).json({
      msg: "Server Error"
    });
  }
};
