import User from "../models/User.js";
import UserItem from "../models/UserItem.js";

export async function getUserShopData(userId) {
    const user = await User.findById(userId).select("name money lvl exp day");
    if (!user) {
        throw new Error("Nie znaleziono użytkownika");
    }
    const items = await UserItem.find({ UserId: userId }).select("ItemNumber Quantity -_id");
    return {
        money: user.money ?? 0,
        lvl: user.lvl ?? 1,
        items
    };
}

export async function buyItem(userId, itemNumber, price, requiredLevel = 1) {
    const itemPrice = Number(price);
    const itemId = Number(itemNumber);
    if (!itemId || Number.isNaN(itemPrice) || itemPrice < 0) {
        throw new Error("Nieprawidłowe dane przedmiotu");
    }
    const updatedUser = await User.findOneAndUpdate(
        {
            _id: userId,
            lvl: { $gte: Number(requiredLevel) },
            money: { $gte: itemPrice }
        },
        {
            $inc: { money: -itemPrice }
        },
        { new: true }
    ).select("money lvl");

    if (!updatedUser) {
        throw new Error("Za mało złota lub za niski poziom, aby kupić ten przedmiot");
    }

    const updatedItem = await UserItem.findOneAndUpdate(
        { UserId: userId, ItemNumber: itemId },
        { $inc: { Quantity: 1 } },
        { new: true, upsert: true }
    );

    return {
        money: updatedUser.money,
        lvl: updatedUser.lvl,
        item: {
            ItemNumber: updatedItem.ItemNumber,
            Quantity: updatedItem.Quantity
        }
    };
}