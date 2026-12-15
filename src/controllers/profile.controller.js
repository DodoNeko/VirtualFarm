import * as profileService from "../services/profile.service.js";

export const get = async (req, res) => {
    try {
        const result = await profileService.get(req.user.id);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({
            error: err.message
        });
    }
};