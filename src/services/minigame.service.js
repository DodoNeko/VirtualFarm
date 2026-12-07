import mongoose from "mongoose";
import User from "../models/User.js";
import UserItem from "../models/UserItem.js";

export async function saveMinigameLoot(userId, money, items) {
    if (money && Number(money) > 0) {
        await User.findByIdAndUpdate(userId, {
            $inc: { money: Number(money) }
        });
    }
    if (Array.isArray(items) && items.length > 0) {
        const userObjectId = new mongoose.Types.ObjectId(userId);

        const bulkOps = items
            .filter(item => Number(item.Quantity) > 0)
            .map(item => ({
                updateOne: {
                    filter: {
                        UserId: userObjectId,
                        ItemNumber: Number(item.ItemNumber)
                    },
                    update: {
                        $inc: { Quantity: Number(item.Quantity) }
                    },
                    upsert: true
                }
            }));

        if (bulkOps.length > 0) {
            await UserItem.bulkWrite(bulkOps);
        }
    }
}