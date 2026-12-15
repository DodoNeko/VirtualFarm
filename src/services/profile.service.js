import Knowledge from "../models/Knowledge.js";
import mongoose from "mongoose";

export const get = async (userId) => {
    const results = await Knowledge.find(
        {
            userId: new mongoose.Types.ObjectId(userId)
        }
    );

    return {
        status: "success",
        results: results.length > 0 ? results : []
    };
};