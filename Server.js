const express = require("express");
const mongoose = require("mongoose");

const Post = require("./Model/Post");   // import model

const app = express();
const PORT = 5000;


app.use(express.json());

mongoose.connect("mongodb://localhost:27017/b39")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));


// i) GET – display all posts
app.get("/getPosts", async (req, res) => {
    try {
        const posts = await Post.find();
        res.json(posts);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ii) POST – add post
app.post("/addPosts", async (req, res) => {
    try {
        const post = new Post(req.body);
        await post.save();
        res.json({ message: "Post added successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
});

// iii) DELETE 
app.delete("/delPosts/:id", async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);
        res.json({ message: "Post deleted successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
});

// iv) PATCH – update post
app.patch("/post/:id", async (req, res) => {
    try {
        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedPost);
    } catch (err) {
        res.status(500).json(err);
    }
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
