const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const postSchema = new Schema({
    postOwner: {
        type: Schema.Types.ObjectId,
        ref: 'Person',
        required: [true, 'Post owner is required']
    },
    
    content: {
        type: String,
                default: "",
maxlength: [1000, 'Post content cannot exceed 1000 characters']
    },
    postImage: {
        type: String,
        default: ''
    },
     caption:{
        type: String,
        default: "", 
        maxLength: 500,
        required: true   
     },
     video:{
        type: String,
        default: "",
     },

    likes: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Person'
        }
    ],
    comments: [{
        type: Schema.Types.ObjectId,
        ref: 'Comment',
    }],
}, {
    timestamps: true // adds createdAt & updatedAt
});

module.exports = mongoose.model('Post', postSchema);
