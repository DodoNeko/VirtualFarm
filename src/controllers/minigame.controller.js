import * as minigame from "../services/minigame.service.js";

export async function finishMinigame(req, res) {
    try {
        const userId = req.user?.id || req.user?._id;
        if (!userId) {
            return res.status(401).json({ message: "Brak autoryzacji użytkownika" });
        }
        const { money, items } = req.body;
        await minigame.saveMinigameLoot(userId, money, items);
        return res.status(200).json({
            status: "success",
            message: "Złoto i przedmioty zostały zapisane w MongoDB"
        });
    } catch (error) {
        console.error("Błąd zapisu wyniku minigry:", error);
        return res.status(500).json({
            status: "error",
            message: "Wystąpił błąd serwera podczas zapisu danych"
        });
    }
}