let repo = null;

const init = (repository) => { repo = repository; };

const createNewUser = (usersMap) => repo.create(usersMap);

const updateUser = (id, changes) => repo.update(id, changes);

module.exports = { init, createNewUser, updateUser };
