const userService = require('../services/userService');

const createNewUser = async (req, res) => {
    try {
        const inserted = await userService.createNewUser(req.body);
        const status = inserted.length > 0 ? 201 : 200;
        res.status(status).json({ status: "OK", data: inserted.length > 0 ? inserted : "No new data to insert" });
    } catch (error) {
        res.status(500).json({ status: "ERROR", message: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const updated = await userService.updateUser(req.params.id, req.body);
        if (!updated) return res.status(404).json({ status: "ERROR", message: "Usuario no encontrado" });
        res.json({ status: "OK", data: updated });
    } catch (error) {
        res.status(500).json({ status: "ERROR", message: error.message });
    }
};

module.exports = { createNewUser, updateUser };
