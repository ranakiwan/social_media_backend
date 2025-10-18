const  Post = require('../models/postSchema');
const Person = require('../models/personSchema');

exports.createPost = async (req, res) => {
    try{
        const postOwner  = await Person.findById(req.body["postOwner"]);
        if(!postOwner) {
            return res.status(401).json({ message: "Please login first to create a post" });
        }
        const newPost = await Post.create({
            postOwner: req.body["postOwner"],
            postImage: req.body["postImage"],
            caption: req.body["caption"],
            content: req.body["content"],
        });
        return res.status(201).json({
            data: newPost,
            message: "Post created successfully",    
        });
    }catch(err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
};

exports.deletePost = async (req, res) => {
    try{
        const userTryingToDelete = await Person.findById(req.body["postOwner"]);
        if(!Person) {
            return res.status(401).json({ message: "User trying to delete the post does not found!!" });
        }
        const post = await Post.findById(req.params["postID"]);
        if(!Post) {
            return res.status(404).json({ message: "Post is not found" });
        }
        if(userTryingToDelete._id.toString() === Post.postOwner.toString()) {
            return res.status(403).json({ message: "User is not allowed  to delete this  post " });
        }
                await Post.deleteOne({ _id: post._id });
return res.status(200).json({
            message: "Post deleted successfully"        }); 

    }catch(err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
};
exports.like = async (req, res) => {
   try {
       const post = await Post.findById(req.params["postID"]);
       if(!Post) {
           return res.status(401).json({ message: "log in to like the post" });
       }
       if(!post.likes.includes(req.body["personID"])) {
           await post.updateOne({ $push: { likes: req.body["personID"] } });
           return res.status(200).json({ message: "Post has been liked" });
       }
       await post.updateOne({ $pull: { likes: req.body["personID"] } });
       
       return res.status(200).json({
           message: "Post unliked successfully",
       });
   } catch(err) {
       console.log(err);
       res.status(500).json({ message: err.message });
   }
};
fetchTimeLinePost = async (req, res) => {
    try {
        const currentUser = await Person.findById(req.body["currentUserID"]);

        if (!currentUser) {
            return res.status(401).json({ message: "Please log in to continue" });
        }

        const currentUserPosts = await Post.find({ postOwner: req.body.currentUserID });

        const friendsPosts = await Promise.all(
            currentUser.friends.map(friendID => Post.find({ postOwner: friendID }))
        );

        // Merge and flatten posts
        const timelinePosts = [...currentUserPosts, ...friendsPosts.flat()];

        // Ternary for response
        return timelinePosts.length <= 0
            ? res.status(404).json({ message: "There's no post" })
            : res.status(200).json({
                  message: "Timeline fetched successfully",
                  count: timelinePosts.length,
                  posts: timelinePosts
              });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
