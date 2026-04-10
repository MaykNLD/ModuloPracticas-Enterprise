let repo = null;

const init = (repository) => { repo = repository; };

const seedWorkouts = async () => {
    const count = await repo.countDocuments();
    if (count === 0) {
        await repo.seedMany();
        console.log('[Seed] Workouts iniciales cargados');
    }
};

const getAllWorkouts = () => repo.getAll();

const getOneWorkout = (id) => repo.getOne(id);

const createNewWorkout = (data) => repo.create(data);

const updateOneWorkout = (id, changes) => repo.update(id, changes);

const deleteOneWorkout = (id) => repo.remove(id);

module.exports = { init, seedWorkouts, getAllWorkouts, getOneWorkout, createNewWorkout, updateOneWorkout, deleteOneWorkout };
