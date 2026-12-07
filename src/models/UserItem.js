import mongoose from "mongoose";

const userItemSchema = new mongoose.Schema(
    {
        "UserId": {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        "ItemNumber": {
            type: Number,
            required: true
        },
        "Quantity": {
            type: Number,
            required: true
        }
    }
)

userItemSchema.index({ UserId: 1, ItemNumber: 1 }, { unique: true });

export default mongoose.model("UserItem", userItemSchema);