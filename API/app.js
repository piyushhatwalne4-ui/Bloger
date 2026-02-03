import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';

const app = express();

// Routers
import userRouter from './router/userRouter.js';
import blogRouter from './router/blogRouter.js';

// Middlewares
app.use(cors());
app.use(fileUpload());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route (for testing)
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Routes
app.use('/user', userRouter);
app.use('/blogs', blogRouter);

// PORT Fix (IMPORTANT)
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

