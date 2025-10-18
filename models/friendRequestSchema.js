const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const friendRequestSchema = new Schema({
    sender: {
        type: Schema.Types.ObjectId,
        ref: 'Person',
    },
    receiver: {
        type: Schema.Types.ObjectId,
        ref: 'Person',
},  
    requestStatus: {
        type: String,
        enum: ['pending', 'accepted', 'declined'],
        default: 'pending'
    }
},{ timestamps: true });
module.exports = mongoose.model('FriendRequest', friendRequestSchema);