const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/portfolio").then(function()
{
  console.log("connected database");
}).catch(function(){
  console.log("Failed to connect database");
  
})

const BlogSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  link: String
});

const Blog = mongoose.model("Blog", BlogSchema);


// GET BLOGS

app.get("/blogs", async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});


// ADD BLOG

app.post("/blogs", async (req, res) => {
  const blog = new Blog(req.body);
  await blog.save();
  res.json(blog);
});


// DELETE BLOG

app.delete("/blogs/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog deleted" });
});

app.listen(8000, () => {
  console.log("Server running on port 5000");
});