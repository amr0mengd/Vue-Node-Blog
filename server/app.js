const express = require("express");
const morgan = require("morgan");
require("dotenv").config();
const mongoose = require("mongoose");
const Blog = require("./models/blog");

//express app
const app = express();

// connect to mongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    app.listen(3000, () =>
      console.log("connected to MongoDB\nServer runs on port 3000"),
    ),
  )
  .catch((err) => console.log(err));

//middlewares
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (err) {
    console.log(err);
    res.status(500);
  }
});

app.post("/api/blogs", (req, res) => {
  try {
    const title = req.body?.title?.trim();
    const description = req.body?.description?.trim();
    if (!title || !description) {
      res.status(400).json({ message: "Text is required" });
    }
    const newBlog = new Blog(req.body);
    newBlog.save().then(res.status(201).json(newBlog));
  } catch (err) {
    console.log(err);
    res.status(500);
  }
});

app.delete("/api/blogs/:id", async (req, res) => {
  const id = req.params.id;
  Blog.findByIdAndDelete(id)
    .then(() => res.json({ message: "Deleted" }))
    .catch((err) => console.log(err));
});
