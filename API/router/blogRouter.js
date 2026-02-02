import express from 'express';

const router = express.Router();

//to link controller on router
import * as blogController from '../controller/blog.controller.js';

router.post("/addblog",blogController.addBlogs);
router.get("/fetchbogs",blogController.fetchBlogs);
router.patch("/updateblogs",blogController.updateBlogs);
router.delete("/deleteblog",blogController.deleteBlogs);
router.get('/single/:id', blogController.fetchBlogById);
router.post("/like/:id", blogController.likeBlog);
router.post("/comment/:id",blogController.addComment);

export default router;