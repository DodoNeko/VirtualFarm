import * as shop from "../services/shop.service.js";

export async function getShopInitData(req, res) {
    try {
        const userId = req.user?.id || req.user?._id;
        if (!userId) {
            return res.status(401).json({ message: "Brak autoryzacji" });
        }

        const data = await shop.getUserShopData(userId);
        return res.status(200).json(data);
    } catch (error) {
        console.error("Błąd pobierania danych sklepu:", error);
        return res.status(500).json({ message: "Błąd serwera" });
    }
}

export async function postBuyItem(req, res) {
    try {
        const userId = req.user?.id || req.user?._id;
        if (!userId) {
            return res.status(401).json({ message: "Brak autoryzacji" });
        }

        const { itemNumber, price, level } = req.body;
        const result = await shop.buyItem(userId, itemNumber, price, level);

        return res.status(200).json(result);
    } catch (error) {
        console.error("Błąd podczas zakupu przedmiotu:", error);
        return res.status(400).json({ message: error.message || "Nie udało się kupić przedmiotu" });
    }
}