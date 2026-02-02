import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';
const app = express();

//to link a router on app.js
import userRouter from './router/userRouter.js';
import blogRouter from './router/blogRouter.js';

//to allow cross origin req
app.use(cors());

//to binary resource 
app.use(fileUpload());

//to read upcoming req data in body
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//to check base url load application level middle 
app.use('/user',userRouter);
app.use('/blogs',blogRouter);

app.listen(3001);
console.log("Server listen at link :http://localhost:3001")