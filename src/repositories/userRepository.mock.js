const { v4: uuidv4 } = require('uuid');

let store = [
    { _id: uuidv4(), name: "Demo User", age: 30, email: "demo@portfolio.dev" }
];

const create = async (usersMap) => {
    const entries = Object.values(usersMap);
    const inserted = [];

    for (const userData of entries) {
        const exists = store.some(u => u.email === userData.email);
        if (!exists) {
            const user = { _id: uuidv4(), ...userData };
            store.push(user);
            inserted.push(user);
        }
    }
    return inserted;
};

const update = (id, changes) => {
    const idx = store.findIndex(u => u._id === id);
    if (idx === -1) return Promise.resolve(null);
    store[idx] = { ...store[idx], ...changes };
    return Promise.resolve(store[idx]);
};

module.exports = { create, update };
