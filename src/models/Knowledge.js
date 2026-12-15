import mongoose from "mongoose";
import User from "./User.js";

const schema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: User,
        required: true
    },
    plantNumber: {
        type: Number,
        required: true,
    }
}, {
    timestamps: true
});

export default mongoose.model("knowledge", schema);