const User = require('../models/User');

const create = async (usersMap) => {
    const entries = Object.values(usersMap);
    const inserted = [];

    for (const userData of entries) {
        const exists = await User.countDocuments({ email: userData.email });
        if (exists === 0) {
            const saved = await new User(userData).save();
            inserted.push(saved);
        }
    }
    return inserted;
};

const update = (id, changes) =>
    User.findByIdAndUpdate(id, { $set: changes }, { new: true });

module.exports = { create, update };
